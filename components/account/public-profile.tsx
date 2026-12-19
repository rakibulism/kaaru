import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRight01Icon, GithubIcon } from "@hugeicons/core-free-icons"

import { Avatar } from "@/components/avatar"
import { CardLink } from "@/components/card-link"
import { GlassArt } from "@/components/glass-art"
import { ScaledPreview } from "@/components/scaled-preview"
import { captionOf } from "@/components/variant-tile"
import type { AvatarSpec } from "@/lib/avatar"
import { examples, getCategory, getVariant } from "@/lib/catalog"
import { joinedDate } from "@/lib/joined"
import type { Contribution, Outcome } from "@/lib/server/github"

const PHONE = "@media (max-width: 639px)"

type Props = { name: string; username: string; avatar: AvatarSpec; joined: number; github: string | null; items: Contribution[] | null }

/** "Dec 19", with the year only when it isn't this year. */
const short = (t: string) => {
  const d = new Date(t)
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", ...(d.getFullYear() === new Date().getFullYear() ? {} : { year: "numeric" }) }).format(d)
}
/** What happened, as the log line starts: "Added to Kaaru Dec 19". */
const DONE: Record<Exclude<Outcome, "waiting">, string> = {
  added: "Added to Kaaru",
  built: "Built into Kaaru",
  fixed: "Fixed in Kaaru",
  merged: "Merged",
  "not-planned": "Not planned",
  closed: "Closed without merging",
}

/** On the shelf: work that led to a component in the catalog, shown as that component. */
const onShelf = (i: Contribution) => (i.outcome === "added" && !!i.category) || ((i.outcome === "built" || i.outcome === "fixed") && !!i.variant)

/** Someone's public page: who they are, and what they asked Kaaru for or gave it. */
export function PublicProfile({ name, username, avatar, joined, github, items }: Props) {
  const shelf = items?.filter(onShelf) ?? []
  // The logs keep everything, newest first, so approved work stays listed with what became of it.
  const log = [...(items ?? [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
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
          {shelf.length ? (
            <section {...stylex.props(st.shelf)}>
              <div>
                <h2 {...stylex.props(st.listTitle)}>
                  In Kaaru, thanks to {first} <span {...stylex.props(st.count)}>{shelf.length}</span>
                </h2>
                <p {...stylex.props(st.shelfSub)}>Components {first} asked for, built or fixed, now in the catalog for anyone to use.</p>
              </div>
              <div {...stylex.props(st.grid)}>
                {shelf.map((i) => (
                  <ShelfCard key={i.number} item={i} />
                ))}
              </div>
            </section>
          ) : null}
        <div {...stylex.props(st.columns)}>
          <List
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
          <List
            title="Requested"
            subtitle={`Every component ${first} asked for on GitHub, and what became of it.`}
            items={requests}
            empty="No requests yet."
          />
        </div>
        </>
      )}
    </div>
  )
}

function List({ title, subtitle, items, empty }: { title: string; subtitle: React.ReactNode; items: Contribution[]; empty: string }) {
  return (
    <section {...stylex.props(st.list)}>
      <h2 {...stylex.props(st.listTitle)}>
        {title} <span {...stylex.props(st.count)}>{items.length}</span>
      </h2>
      <p {...stylex.props(st.listSub)}>{subtitle}</p>
      {items.length ? (
        <ul {...stylex.props(st.ul)}>
          {items.map((i) => (
            <LogRow key={i.number} item={i} />
          ))}
        </ul>
      ) : (
        <p {...stylex.props(st.none)}>{empty}</p>
      )}
    </section>
  )
}

/** "Component request: search bar" reads as "Search bar". */
const plainTitle = (t: string) => {
  const s = t.replace(/^component request:\s*/i, "").trim() || t
  return s.charAt(0).toUpperCase() + s.slice(1)
}

/**
 * One line of the log: what was asked for or sent, then its story in dates ("Asked Dec 18 ·
 * Added to Kaaru Dec 19"). Work that reached the catalog links to it; the GitHub link sits beside.
 */
function LogRow({ item: i }: { item: Contribution }) {
  const asked = i.kind === "request" ? "Asked" : "Sent"
  const inKaaru = onShelf(i) ? (i.variant ? `/${i.variant}` : `/${i.category}`) : null
  const name = i.kind === "request" && i.outcome === "added" && i.category ? (getCategory(i.category)?.title ?? plainTitle(i.title)) : plainTitle(i.title)
  return (
    <li {...stylex.props(st.item, (i.outcome === "not-planned" || i.outcome === "closed") && st.itemDone)}>
      <div {...stylex.props(st.itemTop)}>
        {inKaaru ? (
          <a href={inKaaru} data-sound="link" {...stylex.props(st.itemTitle, st.itemLink)}>
            {name}
          </a>
        ) : (
          <span {...stylex.props(st.itemTitle)}>{name}</span>
        )}
        <a href={i.url} target="_blank" rel="noopener" data-sound="link" aria-label={`#${i.number} on GitHub`} {...stylex.props(st.gh2)}>
          #{i.number}
          <HugeiconsIcon icon={ArrowUpRight01Icon} size={13} strokeWidth={1.7} />
        </a>
      </div>
      <p {...stylex.props(st.itemMeta)}>
        {asked} {short(i.createdAt)}
        {" · "}
        {i.outcome === "waiting" ? (
          i.kind === "request" ? "Waiting for a look" : "Waiting for review"
        ) : (
          <strong {...stylex.props(st.state, (i.outcome === "not-planned" || i.outcome === "closed") && st.stateMuted)}>
            {DONE[i.outcome]}
            {i.doneAt ? ` ${short(i.doneAt)}` : ""}
          </strong>
        )}
        {inKaaru ? (
          <>
            {" · "}
            <a href={inKaaru} data-sound="link" {...stylex.props(st.inline)}>
              {i.variant ? "See it" : "See the looks"}
            </a>
          </>
        ) : null}
      </p>
    </li>
  )
}

/**
 * One component on the shelf: its live preview, its name, and what this person did for it. A
 * request shows the category it asked for; a pull request shows the variant it built or fixed.
 */
function ShelfCard({ item }: { item: Contribution }) {
  const category = getCategory(item.category!)
  const variant = getVariant(item.variant ?? category?.variants[0] ?? "")
  if (!variant || !category) return null
  const Example = examples[variant.id]
  const name = item.variant ? captionOf(variant, "all").name : category.title
  const when = short(item.doneAt ?? item.createdAt)
  const credit = item.outcome === "added" ? `Asked for · added ${when}` : item.outcome === "built" ? `Built · merged ${when}` : `Fixed · merged ${when}`
  // Under it: how many looks a requested category has, or what the fix was.
  const detail = item.outcome === "added" ? `${category.variants.length} looks` : item.outcome === "fixed" ? item.title : category.title
  return (
    <article {...stylex.props(st.card)}>
      <div inert {...stylex.props(st.stage)}>
        {Example ? (
          <ScaledPreview width={variant.preview.width} height={variant.preview.height} aspect={0.68} padding={20}>
            <Example />
          </ScaledPreview>
        ) : null}
      </div>
      <div {...stylex.props(st.caption)}>
        <h3 {...stylex.props(st.cardName)}>
          <CardLink href={item.variant ? `/${variant.id}` : `/${category.id}`} draggable={false} {...stylex.props(st.cardLink)}>
            {name}
          </CardLink>
        </h3>
        <p {...stylex.props(st.cardMeta)}>{credit}</p>
        <p {...stylex.props(st.cardMeta)}>{detail}</p>
      </div>
    </article>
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
  shelf: { display: "flex", flexDirection: "column", gap: 16 },
  shelfSub: { marginTop: 4, marginBottom: 0, fontSize: 14, color: "var(--k-muted)" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: { default: 24, [PHONE]: 20 } },
  card: { position: "relative", display: "flex", flexDirection: "column", gap: 12, minWidth: 0, color: "var(--k-text)" },
  stage: {
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: { default: "var(--k-fill)", [stylex.when.ancestor(":hover")]: "var(--k-fill-hover)" },
    pointerEvents: "none",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  caption: { display: "flex", flexDirection: "column", gap: 2, paddingInline: 4, minWidth: 0 },
  cardName: { margin: 0, fontSize: 14, fontWeight: 500, lineHeight: "20px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  // The link's hit area covers the whole card.
  cardLink: {
    color: "inherit",
    textDecoration: "none",
    outline: "none",
    "::after": { content: '""', position: "absolute", inset: 0, borderRadius: 20 },
    ":focus-visible::after": { outline: "2px solid var(--k-focus)", outlineOffset: 4 },
  },
  cardMeta: { margin: 0, fontSize: 13, lineHeight: "18px", color: "var(--k-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  columns: { display: "grid", gridTemplateColumns: { default: "1fr 1fr", [PHONE]: "1fr" }, gap: { default: 32, [PHONE]: 40 } },
  list: { display: "flex", flexDirection: "column", minWidth: 0 },
  listTitle: { margin: 0, fontSize: 20, fontWeight: 500, display: "flex", alignItems: "baseline", gap: 8 },
  count: { fontSize: 14, color: "var(--k-muted)", fontVariantNumeric: "tabular-nums" },
  inline: { color: "var(--k-text)", textDecoration: "underline", textUnderlineOffset: 3 },
  listSub: { marginTop: 4, marginBottom: 12, fontSize: 14, color: "var(--k-muted)" },
  ul: { listStyle: "none", margin: 0, padding: 0, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--k-line)" },
  item: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    paddingBlock: 14,
    paddingInline: 4,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "var(--k-line)",
    color: "var(--k-text)",
  },
  itemDone: { color: "var(--k-muted)" },
  itemTop: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, minWidth: 0 },
  itemTitle: { fontSize: 15, lineHeight: "22px", fontWeight: 500, overflowWrap: "anywhere", minWidth: 0 },
  itemLink: { color: "inherit", textDecoration: { default: "none", ":hover": "underline" }, textUnderlineOffset: 3 },
  gh2: {
    flexShrink: 0,
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    fontSize: 13,
    color: { default: "var(--k-muted)", ":hover": "var(--k-text)" },
    textDecoration: "none",
    fontVariantNumeric: "tabular-nums",
  },
  itemMeta: { margin: 0, fontSize: 13, lineHeight: "20px", color: "var(--k-muted)" },
  state: { fontWeight: 500, color: "var(--k-text)" },
  stateMuted: { fontWeight: 400, color: "var(--k-muted)" },
  none: { margin: 0, paddingBlock: 14, fontSize: 14, color: "var(--k-muted)", borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--k-line)" },
  empty: { display: "flex", alignItems: "center", gap: 20, paddingBlock: 24, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--k-line)" },
  emptyText: { margin: 0, maxWidth: 460, fontSize: 15, lineHeight: "22px", color: "var(--k-muted)" },
})
