"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, ArrowRight01Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const ICON = { critical: Alert02Icon, warning: Alert02Icon, positive: Tick02Icon, neutral: InformationCircleIcon }

/** "Needs you" rows: a tinted circle by state (pink, amber, green or gray), a bold line over a muted one. */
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
      <span aria-hidden {...stylex.props(styles.circle, CIRCLE[tone])}>
        <HugeiconsIcon icon={ICON[tone]} size={17} strokeWidth={1.6} />
      </span>
      <span {...stylex.props(styles.rowText)}>
        <span {...stylex.props(styles.rowTitle)}>
          {item.title}
          {tone === "critical" ? <span {...stylex.props(styles.sr)}> (urgent)</span> : null}
        </span>
        <span {...stylex.props(styles.detail)}>{item.action ? `${item.action} · ${item.meta}` : item.meta}</span>
      </span>
      {item.value ? <span {...stylex.props(styles.value, tone === "critical" && styles.valueBad)}>{item.value}</span> : null}
    </>
  )
  if (!item.action) return <li {...stylex.props(styles.row)}>{body}</li>
  return (
    <li>
      <button type="button" onClick={() => onItemAction?.(item.id)} {...stylex.props(styles.row, styles.rowBtn)}>
        {body}
        <span aria-hidden {...stylex.props(styles.chev)}>
          <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.6} />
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
    gap: 20,
    width: "100%",
    minWidth: 0,
    padding: { default: 22, "@media (max-width: 860px)": 18 },
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E6E6EA",
    borderRadius: 22,
    color: "#0C0C0E",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  text: { display: "grid", gap: 4, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 17, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.25 },
  lede: { margin: 0, fontSize: 13, color: "#66666C" },
  headBtn: {
    height: { default: 34, "@media (max-width: 860px)": 44 },
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E6E6EA",
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F5F5F7" },
    color: "#0C0C0E",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#1754EA",
    outlineOffset: 2,
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", marginInline: -8 },
  row: { boxSizing: "border-box", display: "flex", alignItems: "center", gap: 14, minHeight: 60, paddingBlock: 10, paddingInline: 8 },
  rowBtn: {
    width: "100%",
    margin: 0,
    borderWidth: 0,
    borderRadius: 12,
    backgroundColor: { default: "transparent", ":hover": "#F5F5F7" },
    color: "inherit",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    outlineColor: "#1754EA",
    outlineOffset: -2,
    transform: { default: null, ":active": "scale(.99)" },
  },
  chev: { display: "inline-flex", flexShrink: 0, color: "#9A9AA0" },
  circle: { display: "inline-grid", placeItems: "center", width: 40, height: 40, flexShrink: 0, borderRadius: 999 },
  critical: { backgroundColor: "#FCE8F1", color: "#C2255C" },
  warning: { backgroundColor: "#FDEED9", color: "#8C5410" },
  positive: { backgroundColor: "#E4F7EA", color: "#13803A" },
  neutral: { backgroundColor: "#F5F5F7", color: "#0C0C0E" },
  rowText: { display: "grid", gap: 2, flexGrow: 1, minWidth: 0 },
  rowTitle: { fontSize: 14, fontWeight: 500, lineHeight: 1.3 },
  detail: { fontSize: 12.5, color: "#66666C" },
  value: { flexShrink: 0, fontSize: 14, fontWeight: 500, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  valueBad: { color: "#C2255C" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})

const CIRCLE = { critical: styles.critical, warning: styles.warning, positive: styles.positive, neutral: styles.neutral }
