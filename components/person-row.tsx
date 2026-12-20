import Link from "next/link"
import * as stylex from "@stylexjs/stylex"

import { Avatar } from "@/components/avatar"
import { profileHref, type Person } from "@/lib/people"

type Props = {
  person: Person
  /** What this person did, in a few words ("4 components · 12 requests"). Falls back to @username. */
  note?: string
  /** Extra control on the right, such as a follow button. */
  end?: React.ReactNode
  onNavigate?: () => void
}

/** One person: photo, name and what they did, linking to their public profile. */
export function PersonRow({ person, note, end, onNavigate }: Props) {
  return (
    <div {...stylex.props(st.row)}>
      <Link href={profileHref(person.username)} onClick={onNavigate} {...stylex.props(st.link)}>
        <Avatar spec={person.avatar} size={40} shape="circle" />
        <span {...stylex.props(st.text)}>
          <span {...stylex.props(st.name)}>{person.name}</span>
          <span {...stylex.props(st.note)}>{note ?? `@${person.username}`}</span>
        </span>
      </Link>
      {end}
    </div>
  )
}

const st = stylex.create({
  row: { display: "flex", alignItems: "center", gap: 12, minWidth: 0, flex: 1 },
  link: { display: "flex", alignItems: "center", gap: 12, minWidth: 0, flex: 1, color: "var(--k-text)", textDecoration: "none" },
  text: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0 },
  name: { fontSize: 15, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  note: { fontSize: 13, color: "var(--k-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontVariantNumeric: "tabular-nums" },
})
