"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, CheckmarkCircle02Icon, Clock01Icon, InformationCircleIcon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const ICON = { critical: Alert02Icon, warning: Clock01Icon, positive: CheckmarkCircle02Icon, neutral: InformationCircleIcon }

/** Each item is a charcoal mini card with a round tone icon, a title, its context and a value. */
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
        {items.map((i) => (
          <Row key={i.id} item={i} onAction={onItemAction} />
        ))}
      </ul>
    </section>
  )
}

function Row({ item, onAction }: { item: ListItem; onAction?: (id: string) => void }) {
  const tone = item.tone ?? "neutral"
  return (
    <li {...stylex.props(styles.item)}>
      <span {...stylex.props(styles.icon, tone === "critical" && styles.iconBad, tone === "warning" && styles.iconWarn, tone === "positive" && styles.iconGood)}>
        <HugeiconsIcon icon={ICON[tone]} size={16} strokeWidth={1.6} aria-hidden />
      </span>
      <div {...stylex.props(styles.body)}>
        <p {...stylex.props(styles.itemTitle)}>{item.title}</p>
        <p {...stylex.props(styles.meta)}>{item.meta}</p>
        {item.action ? (
          <div {...stylex.props(styles.row)}>
            <button type="button" onClick={() => onAction?.(item.id)} {...stylex.props(styles.solid)}>
              {item.action}
            </button>
          </div>
        ) : null}
      </div>
      {item.value ? <span {...stylex.props(styles.value, tone === "critical" && styles.bad)}>{item.value}</span> : null}
    </li>
  )
}

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    padding: 24,
    backgroundColor: "#222222",
    backgroundImage: "radial-gradient(90% 70% at 0% 100%, rgba(215,255,0,0.07), transparent 70%)",
    borderRadius: 28,
    color: "#ffffff",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 14, color: "#9e9e9e" },
  action: {
    height: 32,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#2c2c2c" },
    color: "#9e9e9e",
    font: "inherit",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    outlineColor: "#d7ff00",
    outlineOffset: 2,
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 },
  item: { display: "flex", alignItems: "flex-start", gap: 12, padding: 12, borderRadius: 20, backgroundColor: "#2c2c2c", borderWidth: 1, borderStyle: "solid", borderColor: "rgba(255,255,255,0.04)" },
  icon: { display: "inline-grid", placeItems: "center", width: 32, height: 32, flexShrink: 0, borderRadius: 999, backgroundColor: "#333333", color: "#ffffff" },
  iconBad: { backgroundColor: "rgba(255,122,107,0.14)", color: "#ff7a6b" },
  iconWarn: { backgroundColor: "rgba(255,194,71,0.14)", color: "#ffc247" },
  iconGood: { backgroundColor: "rgba(215,255,0,0.12)", color: "#d7ff00" },
  body: { display: "grid", gap: 4, minWidth: 0, flexGrow: 1 },
  itemTitle: { margin: 0, fontSize: 14, fontWeight: 500 },
  meta: { margin: 0, fontSize: 13, color: "#9e9e9e" },
  row: { display: "flex", alignItems: "center", gap: 6, marginTop: 4, flexWrap: "wrap" },
  // The source's solid white pill.
  solid: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 32,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#E6E6E6" },
    color: "#111111",
    font: "inherit",
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#d7ff00",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "120ms",
  },
  value: { flexShrink: 0, alignSelf: "center", fontSize: 15, fontWeight: 700, letterSpacing: "-0.01em", fontVariantNumeric: "tabular-nums" },
  bad: { color: "#ff7a6b" },
})
