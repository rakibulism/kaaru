"use client"

import { useRef, useState, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft01Icon, ArrowRight01Icon, ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import { CardLink } from "@/components/card-link"
import { ScaledPreview } from "@/components/scaled-preview"
import { captionOf } from "@/components/variant-tile"
import { examples, getCategory, getVariant } from "@/lib/catalog"
import { onShelf, short, type Filter, type ShelfGroup, type Tab } from "@/lib/contributions"
import type { Contribution, Outcome } from "@/lib/server/github"

const PHONE = "@media (max-width: 639px)"

const SHELF_STEP = 8

/**
 * The components someone's work put into Kaaru. Each card renders a live preview, so the shelf
 * shows 8 and adds 8 at a time: a profile with hundreds stays quick.
 */
export function Shelf({ groups }: { groups: ShelfGroup[] }) {
  const [shown, setShown] = useState(SHELF_STEP)
  const left = groups.length - shown
  return (
    <>
      <div {...stylex.props(st.grid)}>
        {groups.slice(0, shown).map((g) => (
          <ShelfCard key={g.key} group={g} />
        ))}
      </div>
      {left > 0 ? (
        <button type="button" onClick={() => setShown((n) => n + SHELF_STEP)} {...stylex.props(st.more)}>
          Show more <span {...stylex.props(st.moreCount)}>{left} left</span>
        </button>
      ) : null}
    </>
  )
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

function ShelfCard({ group }: { group: ShelfGroup }) {
  const first = group.items[0]
  const category = getCategory(first.category!)
  const variant = getVariant(first.variant ?? category?.variants[0] ?? "")
  if (!variant || !category) return null
  const Example = examples[variant.id]
  const isRequest = first.kind === "request"
  const name = isRequest ? category.title : captionOf(variant, "all").name
  const when = short(group.items.reduce((m, i) => ((i.doneAt ?? "") > m ? (i.doneAt ?? "") : m), first.doneAt ?? first.createdAt))
  const built = group.items.some((i) => i.outcome === "built")
  const fixes = group.items.filter((i) => i.outcome === "fixed").length
  const credit = isRequest
    ? group.items.length > 1
      ? `Asked for ${group.items.length} times · added ${when}`
      : `Asked for · added ${when}`
    : built
      ? fixes
        ? `Built, then ${plural(fixes, "fix", "fixes")} · last ${when}`
        : `Built · merged ${when}`
      : fixes > 1
        ? `${plural(fixes, "fix", "fixes")} · last merged ${when}`
        : `Fixed · merged ${when}`
  // Under it: how many looks a requested category has, the fix itself, or the part it belongs to.
  const detail = isRequest ? plural(category.variants.length, "look") : !built && fixes === 1 ? first.title : category.title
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
          <CardLink href={isRequest ? `/${category.id}` : `/${variant.id}`} draggable={false} {...stylex.props(st.cardLink)}>
            {name}
          </CardLink>
        </h3>
        <p {...stylex.props(st.cardMeta)}>{credit}</p>
        <p {...stylex.props(st.cardMeta)}>{detail}</p>
      </div>
    </article>
  )
}

/** What happened, as the log line ends: "Added to Kaaru Dec 19". */
const DONE: Record<Exclude<Outcome, "waiting">, string> = {
  added: "Added to Kaaru",
  built: "Built into Kaaru",
  fixed: "Fixed in Kaaru",
  merged: "Merged",
  "not-planned": "Not planned",
  closed: "Closed without merging",
}

const bucket = (i: Contribution): Exclude<Filter, "all"> =>
  i.outcome === "waiting" ? "waiting" : i.outcome === "not-planned" || i.outcome === "closed" ? "closed" : "done"

const PER_PAGE = 10

/**
 * Every request or pull request, newest first, as a log of what became of each. Long logs get a
 * filter by where things stand and turn in pages of 10.
 */
function Log({
  title,
  intro,
  items,
  empty,
  kind,
  filter,
  onFilter,
}: {
  title: string
  intro: ReactNode
  items: Contribution[]
  empty: string
  kind: Contribution["kind"]
  filter: Filter
  onFilter: (f: Filter) => void
}) {
  const [page, setPage] = useState(1)
  const top = useRef<HTMLElement>(null)
  const counts = { all: items.length, done: 0, waiting: 0, closed: 0 }
  for (const i of items) counts[bucket(i)]++
  const list = filter === "all" ? items : items.filter((i) => bucket(i) === filter)
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE))
  const at = Math.min(page, pages)
  const rows = list.slice((at - 1) * PER_PAGE, at * PER_PAGE)
  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "done", label: kind === "request" ? "Added" : "Merged" },
    { id: "waiting", label: "Waiting" },
    { id: "closed", label: kind === "request" ? "Not planned" : "Closed" },
  ]
  const go = (p: number) => {
    setPage(p)
    // Keep the list's top in view when a page turn would leave it above the screen.
    const t = top.current?.getBoundingClientRect().top ?? 0
    if (t < 0) top.current?.scrollIntoView({ block: "start" })
  }
  return (
    <section ref={top} aria-label={title} {...stylex.props(st.list)}>
      <p {...stylex.props(st.listSub)}>{intro}</p>
      {items.length > PER_PAGE ? (
        <div role="group" aria-label={`Show ${title.toLowerCase()}`} {...stylex.props(st.filters)}>
          {filters
            .filter((f) => f.id === "all" || counts[f.id] > 0)
            .map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => {
                  onFilter(f.id)
                  setPage(1)
                }}
                {...stylex.props(st.chip, filter === f.id && st.chipOn)}
              >
                {f.label} <span {...stylex.props(st.chipCount, filter === f.id && st.chipCountOn)}>{counts[f.id].toLocaleString("en-US")}</span>
              </button>
            ))}
        </div>
      ) : null}
      {rows.length ? (
        <ul {...stylex.props(st.ul)}>
          {rows.map((i) => (
            <LogRow key={i.number} item={i} />
          ))}
        </ul>
      ) : (
        <p {...stylex.props(st.none)}>{empty}</p>
      )}
      {pages > 1 ? (
        <nav aria-label={`${title} pages`} {...stylex.props(st.pager)}>
          <button type="button" aria-label="Previous page" disabled={at === 1} onClick={() => go(at - 1)} {...stylex.props(st.pageBtn)}>
            <HugeiconsIcon icon={ArrowLeft01Icon} size={18} strokeWidth={1.7} />
          </button>
          <span aria-live="polite" {...stylex.props(st.pageText)}>
            {(at - 1) * PER_PAGE + 1}–{(at - 1) * PER_PAGE + rows.length} of {list.length.toLocaleString("en-US")}
          </span>
          <button type="button" aria-label="Next page" disabled={at === pages} onClick={() => go(at + 1)} {...stylex.props(st.pageBtn)}>
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={1.7} />
          </button>
        </nav>
      ) : null}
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
  const off = i.outcome === "not-planned" || i.outcome === "closed"
  return (
    <li {...stylex.props(st.item, off && st.itemOff)}>
      <div {...stylex.props(st.itemTop)}>
        {inKaaru ? (
          <a href={inKaaru} data-sound="link" {...stylex.props(st.itemTitle, st.itemLink)}>
            {name}
          </a>
        ) : (
          <span {...stylex.props(st.itemTitle)}>{name}</span>
        )}
        <a href={i.url} target="_blank" rel="noopener" data-sound="link" aria-label={`#${i.number} on GitHub`} {...stylex.props(st.gh)}>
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
          <strong {...stylex.props(st.state, off && st.stateOff)}>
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
 * The profile's body: what this person put into Kaaru, the pull requests they sent and the
 * components they asked for, one tab each, right under the summary. Nothing waits at the bottom
 * of a long shelf. The open tab and log filter live in the address (?tab=requested&show=waiting),
 * so a view can be linked and comes back on reload.
 */
export function ProfileTabs({
  first,
  groups,
  submissions,
  requests,
  tab: initialTab,
  show: initialShow,
}: {
  first: string
  groups: ShelfGroup[]
  submissions: Contribution[]
  requests: Contribution[]
  tab: Tab | null
  show: Filter | null
}) {
  const tabs = [
    groups.length ? { id: "kaaru" as const, label: "In Kaaru", count: groups.length } : null,
    { id: "submitted" as const, label: "Submitted", count: submissions.length },
    { id: "requested" as const, label: "Requested", count: requests.length },
  ].filter((t) => t !== null)
  // The first tab with something in it, unless the address names one.
  const fallback: Tab = groups.length ? "kaaru" : submissions.length || !requests.length ? "submitted" : "requested"
  const [tab, setTab] = useState<Tab>(initialTab && tabs.some((t) => t.id === initialTab) ? initialTab : fallback)
  const [show, setShow] = useState<Filter>(initialShow ?? "all")
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})

  const remember = (t: Tab, f: Filter) => {
    const q = new URLSearchParams(window.location.search)
    if (t === fallback) q.delete("tab")
    else q.set("tab", t)
    if (f === "all" || t === "kaaru") q.delete("show")
    else q.set("show", f)
    const s = q.toString()
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${s ? `?${s}` : ""}`)
  }
  const pick = (t: Tab) => {
    setTab(t)
    setShow("all")
    remember(t, "all")
  }
  const filter = (f: Filter) => {
    setShow(f)
    remember(tab, f)
  }
  // Arrow keys move between tabs, as a tab list should.
  const onKey = (e: React.KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.id === tab)
    const next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null
    if (next === null) return
    e.preventDefault()
    const t = tabs[(next + tabs.length) % tabs.length]
    pick(t.id)
    refs.current[t.id]?.focus()
  }

  return (
    <div {...stylex.props(st.tabsWrap)}>
      <div role="tablist" aria-label={`${first}'s work`} onKeyDown={onKey} {...stylex.props(st.tabs)}>
        {tabs.map((t) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[t.id] = el
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-controls={`panel-${t.id}`}
            aria-selected={tab === t.id}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => pick(t.id)}
            {...stylex.props(st.tab, tab === t.id && st.tabOn)}
          >
            {t.label} <span {...stylex.props(st.tabCount)}>{t.count.toLocaleString("en-US")}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} {...stylex.props(st.panel)}>
        {tab === "kaaru" ? (
          <>
            <p {...stylex.props(st.listSub)}>Components {first} asked for, built or fixed, now in the catalog for anyone to use.</p>
            <Shelf groups={groups} />
          </>
        ) : tab === "submitted" ? (
          <Log
            key="submitted"
            kind="submission"
            title="Submitted"
            intro={
              <>
                Every pull request {first} sent, and what became of it.{" "}
                <a href="https://github.com/rakibulism/kaaru/blob/main/CONTRIBUTING.md#send-in-a-component" target="_blank" rel="noopener" {...stylex.props(st.inline)}>
                  How to send one in
                </a>
              </>
            }
            items={submissions}
            empty="No submissions yet."
            filter={show}
            onFilter={filter}
          />
        ) : (
          <Log
            key="requested"
            kind="request"
            title="Requested"
            intro={`Every component ${first} asked for on GitHub, and what became of it.`}
            items={requests}
            empty="No requests yet."
            filter={show}
            onFilter={filter}
          />
        )}
      </div>
    </div>
  )
}

const st = stylex.create({
  // Two across on phones, so 8 cards don't make a long single column.
  grid: {
    display: "grid",
    gridTemplateColumns: { default: "repeat(auto-fill, minmax(220px, 1fr))", [PHONE]: "repeat(2, minmax(0, 1fr))" },
    columnGap: { default: 24, [PHONE]: 12 },
    rowGap: { default: 24, [PHONE]: 20 },
  },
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
  // One line each on wide cards; the narrow two-up phone cards let it wrap rather than cut it.
  cardMeta: { margin: 0, fontSize: 13, lineHeight: "18px", color: "var(--k-muted)", whiteSpace: { default: "nowrap", [PHONE]: "normal" }, overflow: "hidden", textOverflow: "ellipsis" },
  more: {
    alignSelf: "flex-start",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 40,
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "var(--k-fill)", ":hover": "var(--k-fill-hover)" },
    color: "var(--k-text)",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    ":focus-visible": { outline: "2px solid var(--k-focus)", outlineOffset: 2 },
  },
  moreCount: { fontWeight: 400, color: "var(--k-faint)", fontVariantNumeric: "tabular-nums" },
  list: { display: "flex", flexDirection: "column", minWidth: 0, scrollMarginTop: 92 },
  listSub: { marginTop: 0, marginBottom: 12, fontSize: 14, lineHeight: "20px", color: "var(--k-muted)" },
  inline: { color: "var(--k-text)", textDecoration: "underline", textUnderlineOffset: 3 },
  filters: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 },
  chip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 32,
    paddingInline: 12,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "var(--k-fill)", ":hover": "var(--k-fill-hover)" },
    color: "var(--k-text)",
    font: "inherit",
    fontSize: 13,
    cursor: "pointer",
    ":focus-visible": { outline: "2px solid var(--k-focus)", outlineOffset: 2 },
  },
  chipOn: { backgroundColor: { default: "var(--k-text)", ":hover": "var(--k-text)" }, color: "var(--k-canvas)" },
  chipCount: { color: "var(--k-muted)", fontVariantNumeric: "tabular-nums" },
  chipCountOn: { color: "var(--k-canvas)", opacity: 0.7 },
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
  itemOff: { color: "var(--k-muted)" },
  itemTop: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, minWidth: 0 },
  itemTitle: { fontSize: 15, lineHeight: "22px", fontWeight: 500, overflowWrap: "anywhere", minWidth: 0 },
  itemLink: { color: "inherit", textDecoration: { default: "none", ":hover": "underline" }, textUnderlineOffset: 3 },
  gh: {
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
  stateOff: { fontWeight: 400, color: "var(--k-muted)" },
  none: { margin: 0, paddingBlock: 14, fontSize: 14, color: "var(--k-muted)", borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--k-line)" },
  pager: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, paddingTop: 12 },
  pageBtn: {
    display: "inline-grid",
    placeItems: "center",
    width: 36,
    height: 36,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "var(--k-fill)", ":hover": "var(--k-fill-hover)", ":disabled": "var(--k-fill)" },
    color: "var(--k-text)",
    cursor: { default: "pointer", ":disabled": "default" },
    opacity: { default: 1, ":disabled": 0.4 },
    ":focus-visible": { outline: "2px solid var(--k-focus)", outlineOffset: 2 },
  },
  pageText: { fontSize: 13, color: "var(--k-muted)", fontVariantNumeric: "tabular-nums" },
  tabsWrap: { display: "flex", flexDirection: "column", gap: 20, minWidth: 0 },
  // Sticks under the site bar, so switching stays one tap away down a long log.
  tabs: {
    position: "sticky",
    top: { default: 72, [PHONE]: 56 },
    zIndex: 2,
    display: "flex",
    gap: 4,
    paddingBlock: 8,
    marginBlock: -8,
    backgroundColor: "var(--k-canvas)",
    overflowX: "auto",
    scrollbarWidth: "none",
  },
  tab: {
    flexShrink: 0,
    display: "inline-flex",
    alignItems: "center",
    gap: { default: 8, [PHONE]: 6 },
    height: 40,
    paddingInline: { default: 16, [PHONE]: 12 },
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "var(--k-fill)" },
    color: "var(--k-muted)",
    font: "inherit",
    fontSize: { default: 15, [PHONE]: 14 },
    fontWeight: 500,
    cursor: "pointer",
    ":focus-visible": { outline: "2px solid var(--k-focus)", outlineOffset: 2 },
  },
  tabOn: { color: "var(--k-text)", backgroundColor: { default: "var(--k-tint)", ":hover": "var(--k-tint)" } },
  tabCount: { fontWeight: 400, color: "var(--k-muted)", fontVariantNumeric: "tabular-nums" },
  panel: { display: "flex", flexDirection: "column", gap: 16, minWidth: 0 },
})
