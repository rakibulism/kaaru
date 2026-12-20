import "server-only"

import { normalizeAvatar } from "@/lib/avatar"
import type { Person } from "@/lib/people"
import { all } from "./db"
import { repoContributions, type Contribution } from "./github"

/** Only what a public profile already shows. */
const COLUMNS = "id, first_name, last_name, username, avatar, github_login, created_at"
export type Row = { id: string; first_name: string; last_name: string; username: string; avatar: string | null; github_login: string | null; created_at: number }

const parse = (s: string | null) => {
  try {
    return s ? JSON.parse(s) : null
  } catch {
    return null
  }
}

export const toPerson = (r: Row): Person => ({
  username: r.username,
  name: `${r.first_name} ${r.last_name}`.trim() || r.username,
  avatar: normalizeAvatar(parse(r.avatar), r.id),
  joined: Number(r.created_at),
  github: r.github_login,
})

const PUBLIC = "is_public = 1 AND username IS NOT NULL"
const like = (s: string) => s.replace(/[\\%_]/g, (c) => `\\${c}`)

/**
 * Public profiles whose username or name matches, best first: the exact username, then usernames
 * and names that start with the words, then any that contain them.
 */
export async function searchPeople(raw: string, limit = 6): Promise<Person[]> {
  const q = raw.trim().replace(/^@+/, "").toLowerCase().slice(0, 64)
  if (q.length < 2) return []
  const name = "lower(first_name || ' ' || last_name)"
  const rows = await all<Row>(
    `SELECT ${COLUMNS} FROM users
     WHERE ${PUBLIC} AND (username LIKE ? ESCAPE '\\' OR ${name} LIKE ? ESCAPE '\\')
     ORDER BY (username = ?) DESC, (username LIKE ? ESCAPE '\\' OR ${name} LIKE ? ESCAPE '\\') DESC, created_at
     LIMIT ?`,
    [`%${like(q)}%`, `%${like(q)}%`, q, `${like(q)}%`, `${like(q)}%`, limit],
  )
  return rows.map(toPerson)
}

/** Public profiles for these usernames, in the order given. */
export async function peopleByUsername(usernames: string[]): Promise<Person[]> {
  if (!usernames.length) return []
  const rows = await all<Row>(`SELECT ${COLUMNS} FROM users WHERE ${PUBLIC} AND username IN (${usernames.map(() => "?").join(",")})`, usernames)
  const by = new Map(rows.map((r) => [r.username, toPerson(r)]))
  return usernames.map((u) => by.get(u)).filter((p): p is Person => !!p)
}

/** Every public profile, newest first, for the people page. */
export async function allPeople(): Promise<(Person & { githubKey: string | null })[]> {
  const rows = await all<Row>(`SELECT ${COLUMNS} FROM users WHERE ${PUBLIC} ORDER BY created_at DESC`)
  return rows.map((r) => ({ ...toPerson(r), githubKey: r.github_login?.toLowerCase() ?? null }))
}

export type PersonStats = {
  /** Merged pull requests plus requests that became part of Kaaru. */
  done: number
  prs: number
  requests: number
  waiting: number
}

const DONE = new Set(["built", "fixed", "merged", "added"])

/** Everyone with a public profile and what they've done on GitHub, from one repo-wide read. */
export async function peopleWithStats(): Promise<{ people: (Person & { stats: PersonStats })[]; githubDown: boolean }> {
  const [people, items] = await Promise.all([allPeople(), repoContributions()])
  const by = new Map<string, PersonStats>()
  for (const c of items ?? []) {
    const k = c.by.toLowerCase()
    const s = by.get(k) ?? { done: 0, prs: 0, requests: 0, waiting: 0 }
    if (DONE.has(c.outcome)) s.done++
    if (c.outcome === "waiting") s.waiting++
    if (c.kind === "submission") s.prs++
    else s.requests++
    by.set(k, s)
  }
  const empty: PersonStats = { done: 0, prs: 0, requests: 0, waiting: 0 }
  return {
    people: people.map(({ githubKey, ...p }) => ({ ...p, stats: (githubKey && by.get(githubKey)) || empty })),
    githubDown: items === null,
  }
}

/**
 * Who a component is owed to, among people with public profiles: whoever's merged pull request
 * added it, and whoever asked for its category in a request that was done.
 */
export async function creditsFor(variantId: string, categoryId: string): Promise<{ built: Person[]; asked: Person[] }> {
  const items = await repoContributions()
  if (!items?.length) return { built: [], asked: [] }
  const logins = (pick: (c: Contribution) => boolean) => [...new Set(items.filter(pick).map((c) => c.by.toLowerCase()))]
  const builtBy = logins((c) => c.outcome === "built" && c.variant === variantId)
  const askedBy = logins((c) => c.kind === "request" && c.outcome === "added" && c.category === categoryId)
  if (!builtBy.length && !askedBy.length) return { built: [], asked: [] }
  const rows = await all<Row>(
    `SELECT ${COLUMNS} FROM users WHERE ${PUBLIC} AND lower(github_login) IN (${[...builtBy, ...askedBy].map(() => "?").join(",")})`,
    [...builtBy, ...askedBy],
  )
  const of = (list: string[]) => list.map((l) => rows.find((r) => r.github_login?.toLowerCase() === l)).filter((r): r is Row => !!r).map(toPerson)
  return { built: of(builtBy), asked: of(askedBy) }
}
