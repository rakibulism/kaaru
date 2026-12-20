import Link from "next/link"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons"

import { PageHead } from "@/components/page-head"
import { PersonRow } from "@/components/person-row"
import { joinedDate } from "@/lib/joined"
import { profileHref, type Person } from "@/lib/people"

type Props = { name: string; username: string; kind: "followers" | "following"; people: Person[] }

/** Who follows someone, or whom they follow: a plain list of people, each linking to their profile. */
export function FollowList({ name, username, kind, people }: Props) {
  const first = name.split(" ")[0]
  const subtitle = people.length
    ? kind === "followers"
      ? `${people.length.toLocaleString("en-US")} ${people.length === 1 ? "person follows" : "people follow"} ${first}.`
      : `${first} follows ${people.length.toLocaleString("en-US")} ${people.length === 1 ? "person" : "people"}.`
    : kind === "followers"
      ? `Nobody follows ${first} yet.`
      : `${first} doesn't follow anyone yet.`
  return (
    <>
      <PageHead
        eyebrow={
          <Link href={profileHref(username)} {...stylex.props(st.back)}>
            <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={1.6} />
            {name}
          </Link>
        }
        title={kind === "followers" ? "Followers" : "Following"}
        subtitle={subtitle}
      />
      {people.length ? (
        <ul {...stylex.props(st.grid)}>
          {people.map((p) => (
            <li key={p.username} {...stylex.props(st.cell)}>
              <PersonRow person={p} note={`@${p.username} · Joined ${joinedDate(p.joined)}`} />
            </li>
          ))}
        </ul>
      ) : (
        <p {...stylex.props(st.empty)}>
          Find people to follow on the{" "}
          <Link href="/people" {...stylex.props(st.inline)}>
            People
          </Link>{" "}
          page.
        </p>
      )}
    </>
  )
}

const st = stylex.create({
  back: { display: "inline-flex", alignItems: "center", gap: 6, color: "var(--k-muted)", textDecoration: "none", fontSize: 14 },
  grid: { listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 },
  cell: { display: "flex", minWidth: 0 },
  empty: { margin: 0, fontSize: 15, color: "var(--k-muted)" },
  inline: { color: "var(--k-text)", textDecoration: "underline", textUnderlineOffset: 3 },
})
