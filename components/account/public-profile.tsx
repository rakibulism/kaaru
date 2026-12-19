import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { GithubIcon } from "@hugeicons/core-free-icons"

import { Log, Shelf } from "@/components/account/profile-parts"
import { Avatar } from "@/components/avatar"
import { GlassArt } from "@/components/glass-art"
import type { AvatarSpec } from "@/lib/avatar"
import { groupShelf } from "@/lib/contributions"
import { joinedDate } from "@/lib/joined"
import type { Contribution } from "@/lib/server/github"

const PHONE = "@media (max-width: 639px)"

type Props = { name: string; username: string; avatar: AvatarSpec; joined: number; github: string | null; items: Contribution[] | null }

const n = (x: number) => x.toLocaleString("en-US")
const plural = (x: number, one: string, many = `${one}s`) => `${n(x)} ${x === 1 ? one : many}`

/**
 * The headline: what this person's work added up to, in one sentence. "Rakibul has put 142
 * components into Kaaru, from 100 merged pull requests and 480 added requests. 12 are waiting."
 */
function summary(first: string, components: number, items: Contribution[]) {
  const prs = items.filter((i) => i.kind === "submission")
  const reqs = items.filter((i) => i.kind === "request")
  const merged = prs.filter((i) => i.outcome === "built" || i.outcome === "fixed" || i.outcome === "merged").length
  const added = reqs.filter((i) => i.outcome === "added").length
  const waiting = items.filter((i) => i.outcome === "waiting").length
  const from = [merged ? plural(merged, "merged pull request") : null, added ? plural(added, "added request") : null].filter(Boolean).join(" and ")
  const lead = components
    ? `${first} has put ${plural(components, "component")} into Kaaru${from ? `, from ${from}` : ""}.`
    : merged
      ? `${first} has ${plural(merged, "merged pull request")} in Kaaru.`
      : `${first} has sent Kaaru ${plural(items.length, "request or pull request", "requests and pull requests")}.`
  const tail = waiting ? ` ${n(waiting)} ${waiting === 1 ? "is" : "are"} waiting.` : ""
  return lead + tail
}

/** Someone's public page: who they are, and what they asked Kaaru for or gave it. */
export function PublicProfile({ name, username, avatar, joined, github, items }: Props) {
  const all = items ?? []
  const groups = groupShelf(all)
  // The logs keep everything, newest first, so approved work stays listed with what became of it.
  const log = [...all].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const requests = log.filter((i) => i.kind === "request")
  const submissions = log.filter((i) => i.kind === "submission")
  const first = name.split(" ")[0]
  return (
    <div {...stylex.props(st.page)}>
      <header {...stylex.props(st.head)}>
        <Avatar spec={avatar} size={112} shape="circle" label={name} />
        <div {...stylex.props(st.who)}>
          <h1 {...stylex.props(st.name)}>{name}</h1>
          <p {...stylex.props(st.meta)}>
            @{username} · Joined <time dateTime={new Date(joined).toISOString()}>{joinedDate(joined)}</time>
          </p>
          {github ? (
            <a href={`https://github.com/${github}`} rel="noopener" target="_blank" data-sound="link" {...stylex.props(st.gh)}>
              <HugeiconsIcon icon={GithubIcon} size={16} strokeWidth={1.6} />
              {github}
            </a>
          ) : null}
        </div>
      </header>

      {!github ? (
        <Empty text={`${first} hasn't linked GitHub, so there are no requests or submissions to show yet.`} />
      ) : items === null ? (
        <Empty text="GitHub didn't answer just now. Requests and submissions show again in a few minutes." />
      ) : (
        <>
          {all.length ? <p {...stylex.props(st.summary)}>{summary(first, groups.length, all)}</p> : null}
          {groups.length ? (
            <section {...stylex.props(st.shelf)}>
              <div>
                <h2 {...stylex.props(st.listTitle)}>
                  In Kaaru, thanks to {first} <span {...stylex.props(st.count)}>{n(groups.length)}</span>
                </h2>
                <p {...stylex.props(st.shelfSub)}>Components {first} asked for, built or fixed, now in the catalog for anyone to use.</p>
              </div>
              <Shelf groups={groups} />
            </section>
          ) : null}
          <div {...stylex.props(st.columns)}>
            <Log
              kind="submission"
              title="Submitted"
              subtitle={
                <>
                  Every pull request {first} sent, and what became of it.{" "}
                  <a href="https://github.com/rakibulism/kaaru/blob/main/CONTRIBUTING.md#send-in-a-component" target="_blank" rel="noopener" {...stylex.props(st.inline)}>
                    How to send one in
                  </a>
                </>
              }
              items={submissions}
              empty="No submissions yet."
            />
            <Log kind="request" title="Requested" subtitle={`Every component ${first} asked for on GitHub, and what became of it.`} items={requests} empty="No requests yet." />
          </div>
        </>
      )}
    </div>
  )
}

function Empty({ text }: { text: string }) {
  return (
    <div {...stylex.props(st.empty)}>
      <GlassArt name="notebook" size={72} />
      <p {...stylex.props(st.emptyText)}>{text}</p>
    </div>
  )
}

const st = stylex.create({
  page: { width: "100%", maxWidth: 960, marginInline: "auto", display: "flex", flexDirection: "column", gap: 48 },
  head: { display: "flex", alignItems: "center", gap: { default: 28, [PHONE]: 18 }, flexWrap: "wrap" },
  who: { display: "flex", flexDirection: "column", gap: 6, minWidth: 0 },
  name: { margin: 0, fontSize: { default: 40, [PHONE]: 30 }, lineHeight: 1.1, fontWeight: 500, letterSpacing: "-0.02em", overflowWrap: "anywhere" },
  meta: { margin: 0, fontSize: 15, color: "var(--k-muted)" },
  gh: { display: "inline-flex", alignItems: "center", gap: 6, marginTop: 4, fontSize: 14, color: "var(--k-text)", textDecoration: "none", width: "fit-content" },
  // The verdict sits right under the header, before any card or list.
  summary: {
    margin: 0,
    marginTop: -24,
    maxWidth: 680,
    fontSize: { default: 20, [PHONE]: 17 },
    lineHeight: 1.45,
    color: "var(--k-text)",
    textWrap: "pretty",
    fontVariantNumeric: "tabular-nums",
  },
  shelf: { display: "flex", flexDirection: "column", gap: 16 },
  shelfSub: { marginTop: 4, marginBottom: 0, fontSize: 14, color: "var(--k-muted)" },
  listTitle: { margin: 0, fontSize: 20, fontWeight: 500, display: "flex", alignItems: "baseline", gap: 8 },
  count: { fontSize: 14, color: "var(--k-muted)", fontVariantNumeric: "tabular-nums" },
  inline: { color: "var(--k-text)", textDecoration: "underline", textUnderlineOffset: 3 },
  columns: { display: "grid", gridTemplateColumns: { default: "1fr 1fr", [PHONE]: "1fr" }, gap: { default: 32, [PHONE]: 40 }, alignItems: "start" },
  empty: { display: "flex", alignItems: "center", gap: 20, paddingBlock: 24, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--k-line)" },
  emptyText: { margin: 0, maxWidth: 460, fontSize: 15, lineHeight: "22px", color: "var(--k-muted)" },
})
