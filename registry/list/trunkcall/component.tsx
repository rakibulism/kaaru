"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, Clock01Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const ICON = { critical: Alert02Icon, warning: Clock01Icon, positive: Tick02Icon, neutral: InformationCircleIcon }

/** Items as soft tiles in a wrapping grid, each with a round chip icon, a title and a plain explanation. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
            {action}
          </button>
        ) : null}
      </header>
      <ul {...stylex.props(styles.list)}>
        {items.map((it) => (
          <Row key={it.id} item={it} onAction={onItemAction} />
        ))}
      </ul>
    </section>
  )
}

function Row({ item, onAction }: { item: ListItem; onAction?: (id: string) => void }) {
  const tone = item.tone ?? "neutral"
  return (
    <li {...stylex.props(styles.row)}>
      <span {...stylex.props(styles.icon, styles[tone])}>
        <HugeiconsIcon icon={ICON[tone]} size={18} strokeWidth={1.6} aria-hidden />
      </span>
      <div {...stylex.props(styles.body)}>
        <div {...stylex.props(styles.top)}>
          <p {...stylex.props(styles.itemTitle)}>{item.title}</p>
          {item.value ? <span {...stylex.props(styles.value)}>{item.value}</span> : null}
        </div>
        <p {...stylex.props(styles.detail)}>{item.meta}</p>
        {item.action ? (
          <span {...stylex.props(styles.rowAction)}>
            <button type="button" onClick={() => onAction?.(item.id)} {...stylex.props(styles.action)}>
              {item.action}
            </button>
          </span>
        ) : null}
      </div>
    </li>
  )
}

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 20,
    backgroundColor: "#E7EBDE",
    borderRadius: 24,
    color: "#1E2812",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 15, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#545E47" },
  action: {
    height: 34,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "rgba(120,128,100,0.10)", ":hover": "rgba(120,128,100,0.17)" },
    color: "#1E2812",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#1E2812",
    outlineOffset: 2,
  },
  list: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
    gap: 12,
  },
  row: {
    display: "grid",
    gridTemplateColumns: "32px minmax(0, 1fr)",
    alignItems: "start",
    gap: 12,
    padding: 16,
    borderRadius: 16,
    backgroundColor: "rgba(120,128,100,0.10)",
  },
  icon: { display: "inline-grid", placeItems: "center", width: 32, height: 32, borderRadius: 999, color: "#1E2812" },
  critical: { backgroundColor: "#FDC985" },
  warning: { backgroundColor: "#FDC985" },
  positive: { backgroundColor: "#DFF3A6" },
  neutral: { backgroundColor: "#F7F4EA" },
  body: { display: "grid", gap: 2, minWidth: 0 },
  top: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 10 },
  itemTitle: { margin: 0, fontSize: 14, fontWeight: 500, minWidth: 0 },
  value: { fontSize: 14, fontWeight: 500, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  detail: { margin: 0, fontSize: 13, color: "#545E47" },
  rowAction: { justifySelf: "start", marginTop: 10 },
})
