import "server-only"

import { categories, getVariant } from "@/lib/catalog"

const REPO = "rakibulism/kaaru"

/**
 * Where a request or a pull request stands for the person who opened it.
 * - waiting: still open
 * - added: a request closed as completed (its component is in Kaaru)
 * - not-planned: a request closed without building it
 * - built: a merged pull request that added a component
 * - fixed: a merged pull request that changed one
 * - merged: a merged pull request that touched no component (docs, the site)
 * - closed: a pull request closed without merging
 */
export type Outcome = "waiting" | "added" | "not-planned" | "built" | "fixed" | "merged" | "closed"

export type Contribution = {
  number: number
  title: string
  url: string
  kind: "request" | "submission"
  outcome: Outcome
  createdAt: string
  /** When it was closed as completed or merged. */
  doneAt: string | null
  /** The catalog page it led to: a category for a request, a variant for a pull request. */
  category: string | null
  variant: string | null
  /** The GitHub username of whoever opened it. */
  by: string
}

const key = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/(?:es|s)$/, "")

/**
 * The catalog category a request asked for. A "category:<id>" label on the issue wins; otherwise
 * the name after "Component request:" matched against category ids and titles, singular or plural.
 */
function categoryOf(i: { title: string; labels?: { name?: string }[] }) {
  const label = i.labels?.map((l) => l.name ?? "").find((n) => n.startsWith("category:"))
  if (label) return categories.find((c) => c.id === label.slice(9))?.id ?? null
  const asked = key(i.title.replace(/^component request:\s*/i, ""))
  if (!asked) return null
  return categories.find((c) => key(c.id) === asked || key(c.title) === asked)?.id ?? null
}

type Headers = Record<string, string>

/** GitHub API headers, with the OAuth app's id and secret for the higher rate limit when set. */
function ghHeaders(): Headers {
  const headers: Headers = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "kaaru-catalog" }
  const id = process.env.GITHUB_CLIENT_ID
  const secret = process.env.GITHUB_CLIENT_SECRET
  if (id && secret) headers.Authorization = `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`
  return headers
}

/** How many people starred the repo, cached for an hour; null when GitHub doesn't answer. */
export async function repoStars(): Promise<number | null> {
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}`, { headers: ghHeaders(), next: { revalidate: 3600 } })
    if (!r.ok) return null
    const j = (await r.json()) as { stargazers_count?: number }
    return typeof j.stargazers_count === "number" ? j.stargazers_count : null
  } catch {
    return null
  }
}

/**
 * What a merged pull request did to the catalog, from the files it changed: a new
 * registry/<category>/<slug>/component.tsx is a built component, any other change under a
 * variant's folder a fix to it. Merged pull requests don't change, so this is cached for a day.
 */
async function prOutcome(n: number, headers: Headers): Promise<{ outcome: Outcome; variant: string | null }> {
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/pulls/${n}/files?per_page=100`, { headers, next: { revalidate: 86400 } })
    if (!r.ok) return { outcome: "merged", variant: null }
    const files = (await r.json()) as { filename: string; status: string }[]
    let fixed: string | null = null
    for (const f of files) {
      const m = /^registry\/([^/]+)\/([^/_][^/]*)\/([^/]+)$/.exec(f.filename)
      if (!m) continue
      const id = `${m[1]}/${m[2]}`
      if (!getVariant(id)) continue
      if (m[3] === "component.tsx" && f.status === "added") return { outcome: "built", variant: id }
      fixed ??= id
    }
    return fixed ? { outcome: "fixed", variant: fixed } : { outcome: "merged", variant: null }
  } catch {
    return { outcome: "merged", variant: null }
  }
}

/**
 * A component request: the request form labels it, and requests opened before the form start with
 * "Component request:". Bug reports and other issues aren't requests.
 */
const isRequest = (i: { title: string; labels?: { name?: string }[] }) =>
  i.labels?.some((l) => l.name === "request") || /^component request:/i.test(i.title)

/**
 * Issues (requests) and pull requests (submissions) this GitHub user opened on Kaaru's repo.
 * Uses the OAuth app's id and secret for the higher rate limit; cached for two minutes.
 */
export async function contributions(login: string): Promise<Contribution[] | null> {
  const headers = ghHeaders()
  try {
    // GitHub pages at 100. Read pages until one comes back short, up to MAX_PAGES (2,000 items).
    const items: Issue[] = []
    for (let page = 1; page <= MAX_PAGES; page++) {
      const r = await fetch(`https://api.github.com/repos/${REPO}/issues?creator=${encodeURIComponent(login)}&state=all&per_page=100&sort=created&page=${page}`, {
        headers,
        next: { revalidate: 120, tags: [`gh-${login.toLowerCase()}`] },
      })
      // A later page failing still shows what came before it.
      if (!r.ok) return items.length ? finish(items, headers) : null
      const batch = (await r.json()) as Issue[]
      items.push(...batch)
      if (batch.length < 100) break
    }
    return await finish(items, headers)
  } catch {
    return null
  }
}

/**
 * Every request and pull request anyone opened on the repo, for the people page and the credits on
 * component pages. One list for the whole site, cached for ten minutes.
 */
export async function repoContributions(): Promise<Contribution[] | null> {
  const headers = ghHeaders()
  try {
    const items: Issue[] = []
    for (let page = 1; page <= MAX_PAGES; page++) {
      const r = await fetch(`https://api.github.com/repos/${REPO}/issues?state=all&per_page=100&sort=created&page=${page}`, {
        headers,
        next: { revalidate: 600, tags: ["gh-repo"] },
      })
      if (!r.ok) return items.length ? finish(items, headers) : null
      const batch = (await r.json()) as Issue[]
      items.push(...batch)
      if (batch.length < 100) break
    }
    return await finish(items, headers)
  } catch {
    return null
  }
}

type Issue = {
  number: number
  title: string
  html_url: string
  state: "open" | "closed"
  state_reason?: string | null
  created_at: string
  closed_at: string | null
  labels?: { name?: string }[]
  pull_request?: { merged_at: string | null }
  user?: { login?: string } | null
}

const MAX_PAGES = 20
/** Merged pull requests each need their files read; this many at once keeps GitHub happy. */
const AT_ONCE = 6

async function inBatches<T, R>(list: T[], fn: (x: T) => Promise<R>) {
  const out: R[] = []
  for (let i = 0; i < list.length; i += AT_ONCE) out.push(...(await Promise.all(list.slice(i, i + AT_ONCE).map(fn))))
  return out
}

async function finish(items: Issue[], headers: Headers): Promise<Contribution[]> {
  const out = await inBatches(items, async (i): Promise<Contribution | null> => {
    const base = { number: i.number, title: i.title, url: i.html_url, createdAt: i.created_at, by: i.user?.login ?? "" }
    if (i.pull_request) {
      const merged = i.pull_request.merged_at
      if (!merged) {
        if (i.state === "open") return { ...base, kind: "submission", outcome: "waiting", doneAt: null, category: null, variant: null }
        // Closed without merging: it stays in the person's log, so they see what happened to it.
        return { ...base, kind: "submission", outcome: "closed", doneAt: i.closed_at, category: null, variant: null }
      }
      const { outcome, variant } = await prOutcome(i.number, headers)
      return { ...base, kind: "submission", outcome, doneAt: merged, category: variant ? getVariant(variant)!.category : null, variant }
    }
    if (!isRequest(i)) return null
    const category = categoryOf(i)
    if (i.state === "open") return { ...base, kind: "request", outcome: "waiting", doneAt: null, category, variant: null }
    // Closed as not planned: it wasn't built. Closed any other way: it's in Kaaru, shown as its
    // category's card when the name matches one.
    if (i.state_reason === "not_planned") return { ...base, kind: "request", outcome: "not-planned", doneAt: i.closed_at, category: null, variant: null }
    return { ...base, kind: "request", outcome: "added", doneAt: i.closed_at, category, variant: null }
  })
  // Done first (newest done first), then waiting (newest first), then not planned or closed.
  const rank: Record<Outcome, number> = { built: 0, added: 0, fixed: 0, merged: 1, waiting: 2, "not-planned": 3, closed: 3 }
  return out
    .filter((x): x is Contribution => !!x)
    .sort((a, b) => rank[a.outcome] - rank[b.outcome] || (b.doneAt ?? b.createdAt).localeCompare(a.doneAt ?? a.createdAt))
}
