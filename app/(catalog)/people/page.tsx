import type { Metadata } from "next"
import Link from "next/link"
import * as stylex from "@stylexjs/stylex"

import { PageHead } from "@/components/page-head"
import { PersonRow } from "@/components/person-row"
import { joinedDate } from "@/lib/joined"
import type { Person } from "@/lib/people"
import { followingOf } from "@/lib/server/follows"
import { repoContributions, type Contribution } from "@/lib/server/github"
import { peopleWithStats, type PersonStats } from "@/lib/server/people"
import { currentUser } from "@/lib/server/session"

export const metadata: Metadata = {
  title: "People",
  description: "The people behind Kaaru: who built its components, asked for them and shares their work here.",
}

const PHONE = "@media (max-width: 639px)"
const PAGE = 30
const SORTS = [
  { id: "active", label: "Most active" },
  { id: "new", label: "Newest" },
  { id: "following", label: "Following" },
] as const
type Sort = (typeof SORTS)[number]["id"]

type Search = { searchParams: Promise<{ sort?: string; page?: string }> }

const n = (x: number) => x.toLocaleString("en-US")
const plural = (x: number, one: string, many = `${one}s`) => `${n(x)} ${x === 1 ? one : many}`

/** What someone did, in a few words: "3 in Kaaru · 2 pull requests · 5 requests". */
function note(s: PersonStats, joined: number) {
  const parts = [
    s.done ? `${n(s.done)} in Kaaru` : null,
    s.prs ? plural(s.prs, "pull request") : null,
    s.requests ? plural(s.requests, "request") : null,
  ].filter(Boolean)
  return parts.length ? parts.join(" · ") : `Joined ${joinedDate(joined)}`
}

const href = (sort: Sort, page = 1) => {
  const q = new URLSearchParams()
  if (sort !== "active") q.set("sort", sort)
  if (page > 1) q.set("page", String(page))
  const s = q.toString()
  return s ? `/people?${s}` : "/people"
}

const SAID: Record<Contribution["outcome"], string> = {
  built: "Built",
  fixed: "Fixed",
  merged: "Merged",
  added: "Asked for, now in Kaaru",
  waiting: "Waiting",
  "not-planned": "Not planned",
  closed: "Closed",
}
const shortDate = (t: string) => new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(t))

/** The people you follow, most recently active first, each with the latest thing they did. */
async function followingFeed(userId: string) {
  const [people, items] = await Promise.all([followingOf(userId), repoContributions()])
  const latest = new Map<string, Contribution>()
  for (const c of items ?? []) {
    const k = c.by.toLowerCase()
    const at = c.doneAt ?? c.createdAt
    const had = latest.get(k)
    if (!had || at > (had.doneAt ?? had.createdAt)) latest.set(k, c)
  }
  return people
    .map(({ githubKey, ...p }) => ({ person: p as Person, last: githubKey ? latest.get(githubKey) ?? null : null }))
    .sort((a, b) => (b.last ? (b.last.doneAt ?? b.last.createdAt) : "").localeCompare(a.last ? (a.last.doneAt ?? a.last.createdAt) : ""))
}

export default async function PeoplePage({ searchParams }: Search) {
  const q = await searchParams
  const sort: Sort = SORTS.find((s) => s.id === q.sort)?.id ?? "active"
  const [{ people, githubDown }, me] = await Promise.all([peopleWithStats(), currentUser()])
  if (sort === "following") return <Following me={me?.id ?? null} total={people.length} />
  const score = (s: PersonStats) => s.done * 3 + s.prs + s.requests
  const list =
    sort === "new"
      ? people
      : [...people].sort((a, b) => b.stats.done - a.stats.done || score(b.stats) - score(a.stats) || b.joined - a.joined)
  const pages = Math.max(1, Math.ceil(list.length / PAGE))
  const page = Math.min(pages, Math.max(1, Number.parseInt(q.page ?? "1", 10) || 1))
  const shown = list.slice((page - 1) * PAGE, page * PAGE)
  const shaped = people.filter((p) => p.stats.done).length

  const verdict = !people.length
    ? "Nobody has made their profile public yet. Make yours public and you'll be the first one here."
    : `${plural(people.length, "person shares", "people share")} their work on Kaaru${shaped ? `, and ${n(shaped)} of them ${shaped === 1 ? "has" : "have"} put something into it` : ""}.`

  return (
    <>
      <PageHead
        title="People"
        subtitle={verdict}
        side={
          people.length > 1 ? (
            <nav aria-label="Sort people" {...stylex.props(st.sorts)}>
              {SORTS.filter((s) => s.id !== "following" || me).map((s) => (
                <Link key={s.id} href={href(s.id)} aria-current={s.id === sort ? "page" : undefined} {...stylex.props(st.sort, s.id === sort && st.sortOn)}>
                  {s.label}
                </Link>
              ))}
            </nav>
          ) : null
        }
      />

      {githubDown ? <p {...stylex.props(st.notice)}>GitHub didn&apos;t answer just now, so contributions are missing. They show again in a few minutes.</p> : null}

      {shown.length ? (
        <ul {...stylex.props(st.grid)}>
          {shown.map((p) => (
            <li key={p.username} {...stylex.props(st.cell)}>
              <PersonRow person={p} note={note(p.stats, p.joined)} />
            </li>
          ))}
        </ul>
      ) : null}

      {pages > 1 ? (
        <nav aria-label="Pages" {...stylex.props(st.pager)}>
          {page > 1 ? (
            <Link href={href(sort, page - 1)} {...stylex.props(st.pageLink)}>
              Previous
            </Link>
          ) : null}
          <span {...stylex.props(st.pageNow)}>
            Page {n(page)} of {n(pages)}
          </span>
          {page < pages ? (
            <Link href={href(sort, page + 1)} {...stylex.props(st.pageLink)}>
              Next
            </Link>
          ) : null}
        </nav>
      ) : null}

      <p {...stylex.props(st.invite)}>
        Not here yet? Make your profile public in{" "}
        <Link href="/account" {...stylex.props(st.inline)}>
          your account
        </Link>
        , and link GitHub to show what you&apos;ve built and asked for.
      </p>
    </>
  )
}

async function Following({ me, total }: { me: string | null; total: number }) {
  const feed = me ? await followingFeed(me) : []
  const head = (
    <PageHead
      title="People"
      subtitle={
        !me
          ? "Sign in to follow people and see what they've been building."
          : feed.length
            ? feed.length === 1
              ? "What the person you follow did last on Kaaru."
              : `What the ${n(feed.length)} people you follow did last on Kaaru.`
            : "You don't follow anyone yet. Open someone's profile and press Follow."
      }
      side={
        <nav aria-label="Sort people" {...stylex.props(st.sorts)}>
          {SORTS.filter((s) => s.id !== "following" || me).map((s) => (
            <Link key={s.id} href={href(s.id)} aria-current={s.id === "following" ? "page" : undefined} {...stylex.props(st.sort, s.id === "following" && st.sortOn)}>
              {s.label}
            </Link>
          ))}
        </nav>
      }
    />
  )
  return (
    <>
      {head}
      {!me ? (
        <p {...stylex.props(st.invite)}>
          <Link href="/sign-in?next=%2Fpeople%3Fsort%3Dfollowing" {...stylex.props(st.inline)}>
            Sign in
          </Link>{" "}
          to see the people you follow{total ? `, or browse all ${n(total)} on the People page` : ""}.
        </p>
      ) : feed.length ? (
        <ul {...stylex.props(st.grid)}>
          {feed.map(({ person, last }) => (
            <li key={person.username} {...stylex.props(st.cell)}>
              <PersonRow
                person={person}
                note={last ? `${SAID[last.outcome]}: ${last.title.replace(/^component request:\s*/i, "")} · ${shortDate(last.doneAt ?? last.createdAt)}` : `@${person.username} · Nothing on GitHub yet`}
              />
            </li>
          ))}
        </ul>
      ) : null}
    </>
  )
}

const st = stylex.create({
  sorts: { display: "flex", gap: 4 },
  sort: {
    display: "inline-flex",
    alignItems: "center",
    height: 36,
    paddingInline: 14,
    borderRadius: 999,
    fontSize: 14,
    fontWeight: 500,
    color: "var(--k-text)",
    textDecoration: "none",
    backgroundColor: { default: "transparent", ":hover": "var(--k-fill)" },
  },
  sortOn: { backgroundColor: { default: "var(--k-tint)", ":hover": "var(--k-tint)" } },
  notice: { margin: 0, marginBottom: 24, fontSize: 14, color: "var(--k-muted)" },
  grid: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    columnGap: 24,
    rowGap: { default: 24, [PHONE]: 20 },
  },
  cell: { display: "flex", minWidth: 0 },
  pager: { display: "flex", alignItems: "center", gap: 16, marginTop: 40 },
  pageLink: { fontSize: 14, fontWeight: 500, color: "var(--k-text)", textDecoration: "underline", textUnderlineOffset: 3 },
  pageNow: { fontSize: 14, color: "var(--k-muted)", fontVariantNumeric: "tabular-nums" },
  invite: { margin: 0, marginTop: 48, maxWidth: 560, fontSize: 14, lineHeight: "21px", color: "var(--k-muted)" },
  inline: { color: "var(--k-text)", textDecoration: "underline", textUnderlineOffset: 3 },
})
