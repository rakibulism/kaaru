"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, ArrowRight01Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const ICON = { critical: Alert02Icon, warning: Alert02Icon, positive: Tick02Icon, neutral: InformationCircleIcon }

/** Rows with a leading square tile on dotted rules; urgent rows get the ink tile with a yellow glyph. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.headBtn)}>
            {action}
          </button>
        ) : null}
      </header>
      <ul {...stylex.props(styles.list)}>
        {items.map((it) => (
          <Row key={it.id} item={it} onItemAction={onItemAction} />
        ))}
      </ul>
    </section>
  )
}

function Row({ item, onItemAction }: { item: ListItem; onItemAction?: (id: string) => void }) {
  const tone = item.tone ?? "neutral"
  const body = (
    <>
      <span aria-hidden {...stylex.props(styles.icon, tone === "critical" && styles.high, tone === "positive" && styles.ok)}>
        <HugeiconsIcon icon={ICON[tone]} size={18} strokeWidth={1.6} />
      </span>
      <span {...stylex.props(styles.rowText)}>
        <span {...stylex.props(styles.rowTitle)}>
          {item.title}
          {tone === "critical" ? <span {...stylex.props(styles.sr)}> (urgent)</span> : null}
        </span>
        <span {...stylex.props(styles.detail)}>{item.meta}</span>
      </span>
    </>
  )
  if (!item.action) {
    return (
      <li {...stylex.props(styles.li)}>
        <div {...stylex.props(styles.row)}>
          {body}
          {item.value ? <span {...stylex.props(styles.pill)}>{item.value}</span> : null}
        </div>
      </li>
    )
  }
  /* The source's one-button row: the action shows as a pill on desktop and a chevron on phones. */
  return (
    <li {...stylex.props(styles.li)}>
      <button type="button" aria-label={`${item.action}: ${item.title}`} onClick={() => onItemAction?.(item.id)} {...stylex.props(styles.row, styles.rowBtn)}>
        {body}
        {item.value ? <span {...stylex.props(styles.figure)}>{item.value}</span> : null}
        <span aria-hidden {...stylex.props(styles.pill, styles.pillWide)}>{item.action}</span>
        <span aria-hidden {...stylex.props(styles.chev)}>
          <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={1.6} />
        </span>
      </button>
    </li>
  )
}

const styles = stylex.create({
  card: {
    position: "relative",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: { default: 20, [PHONE]: 16 },
    width: "100%",
    minWidth: 0,
    padding: { default: 24, [PHONE]: 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  text: { display: "grid", gap: 3, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: { default: 18, [PHONE]: 17 }, fontWeight: 400, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#62625C" },
  headBtn: {
    height: { default: 36, [PHONE]: 44 },
    paddingInline: 16,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#F4F4F1", ":hover": "#EAEAE6" },
    color: "#0A0A0A",
    font: "inherit",
    fontSize: { default: 13, [PHONE]: 15 },
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", marginInline: -10 },
  li: { borderTopWidth: { default: 1, ":first-child": 0 }, borderTopStyle: "dotted", borderTopColor: "#DCDCD7" },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    minHeight: 64,
    paddingBlock: 12,
    paddingInline: 10,
    borderRadius: 14,
  },
  rowBtn: {
    boxSizing: "border-box",
    width: "100%",
    margin: 0,
    borderWidth: 0,
    backgroundColor: { default: "transparent", ":hover": "#F4F4F1" },
    color: "#0A0A0A",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    outlineColor: "#0A0A0A",
    outlineOffset: -2,
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.99)" },
  },
  figure: { flexShrink: 0, fontSize: 14, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" },
  pillWide: { display: { default: "inline-flex", [PHONE]: "none" } },
  chev: { display: { default: "none", [PHONE]: "inline-flex" }, flexShrink: 0, color: "#62625C" },
  icon: { display: "inline-grid", placeItems: "center", width: 40, height: 40, flexShrink: 0, borderRadius: 12, backgroundColor: "#F4F4F1", color: "#0A0A0A" },
  high: { backgroundColor: "#0A0A0A", color: "#F1F42B" },
  ok: { backgroundColor: "#F1F42B", color: "#0A0A0A" },
  rowText: { display: "grid", gap: 2, flexGrow: 1, minWidth: 0 },
  rowTitle: { fontSize: 15 },
  detail: { fontSize: 13, color: "#62625C" },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    height: 34,
    paddingInline: 14,
    flexShrink: 0,
    borderRadius: 999,
    backgroundColor: "#F4F4F1",
    fontSize: 13,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
