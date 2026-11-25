"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, CheckmarkCircle02Icon, InformationCircleIcon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const ICON = { critical: Alert02Icon, warning: Alert02Icon, positive: CheckmarkCircle02Icon, neutral: InformationCircleIcon }

/** Rows split by soft hairlines, each led by a round tile; urgent rows get the ink tile. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>
            <HugeiconsIcon icon={Alert02Icon} size={16} strokeWidth={1.6} aria-hidden />
            {title}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.button)}>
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
  const value = item.value ? (
    <span {...stylex.props(styles.value)}>
      {tone === "warning" || tone === "positive" ? <span aria-hidden {...stylex.props(styles.dot, tone === "warning" ? styles.dotWarn : styles.dotOk)} /> : null}
      {item.value}
    </span>
  ) : null
  return (
    <li {...stylex.props(styles.row, item.action ? styles.rowWrap : null)}>
      <span aria-hidden {...stylex.props(styles.icon, tone === "critical" && styles.iconHigh)}>
        <HugeiconsIcon icon={ICON[tone]} size={17} strokeWidth={1.6} />
      </span>
      <div {...stylex.props(styles.rowText, item.action ? styles.textWrap : null)}>
        <p {...stylex.props(styles.rowTitle)}>
          {item.title}
          {tone === "critical" ? <span {...stylex.props(styles.sr)}> (urgent)</span> : null}
        </p>
        <p {...stylex.props(styles.detail)}>{item.meta}</p>
      </div>
      {item.action ? (
        <span {...stylex.props(styles.end)}>
          {value}
          <button type="button" onClick={() => onItemAction?.(item.id)} {...stylex.props(styles.button)}>
            {item.action}
          </button>
        </span>
      ) : (
        value
      )}
    </li>
  )
}

const styles = stylex.create({
  card: {
    position: "relative",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 16,
    width: "100%",
    minWidth: 0,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 400 },
  lede: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5A5A5A" },
  button: {
    height: 32,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#F1F1F1", ":hover": "#E7E7E7" },
    color: "#0A0A0A",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
    outlineColor: "#0A0A0A",
    outlineOffset: 2,
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid" },
  row: {
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    paddingBlock: 12,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "#EFEFEF",
  },
  rowWrap: { flexWrap: "wrap" },
  textWrap: { flexBasis: 200 },
  end: { display: "inline-flex", alignItems: "flex-start", gap: 12, marginLeft: "auto", flexShrink: 0 },
  icon: { display: "inline-grid", placeItems: "center", width: 36, height: 36, flexShrink: 0, borderRadius: 999, backgroundColor: "#F1F1F1" },
  iconHigh: { backgroundColor: "#0A0A0A", color: "#FFFFFF" },
  rowText: { display: "grid", gap: 2, flexGrow: 1, minWidth: 0 },
  rowTitle: { margin: 0, fontSize: 14, fontWeight: 400 },
  detail: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5A5A5A" },
  value: { display: "inline-flex", alignItems: "center", gap: 6, flexShrink: 0, paddingTop: 6, fontSize: 15, fontWeight: 300, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" },
  dot: { width: 7, height: 7, borderRadius: 999, outlineWidth: 1, outlineStyle: "solid", outlineColor: "#0A0A0A" },
  dotWarn: { backgroundColor: "#D9EB7A" },
  dotOk: { backgroundColor: "#76FB91" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
