"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const ICON = { critical: Alert02Icon, warning: Alert02Icon, neutral: InformationCircleIcon, positive: Tick02Icon } as const

/**
 * The dusk card (oxblood to crimson) with a big uppercase title. Each row starts with a round
 * checklist circle (flame for urgent, glass for the rest), then the title and its detail, and the
 * value as a small pill at the end.
 */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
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
  return (
    <li {...stylex.props(styles.row, item.action ? styles.rowWrap : null)}>
      <span aria-hidden {...stylex.props(styles.icon, tone === "critical" && styles.iconHigh, tone === "positive" && styles.iconDone)}>
        <HugeiconsIcon icon={ICON[tone]} size={18} strokeWidth={1.6} />
      </span>
      <div {...stylex.props(styles.text, item.action ? styles.textWrap : null)}>
        <p {...stylex.props(styles.itemTitle)}>{item.title}</p>
        <p {...stylex.props(styles.meta)}>{item.meta}</p>
      </div>
      {item.action ? (
        <span {...stylex.props(styles.end)}>
          {item.value ? <span {...stylex.props(styles.tag, tone === "critical" && styles.tagStrong)}>{item.value}</span> : null}
          <button type="button" onClick={() => onItemAction?.(item.id)} {...stylex.props(styles.action)}>
            {item.action}
          </button>
        </span>
      ) : item.value ? (
        <span {...stylex.props(styles.tag, tone === "critical" && styles.tagStrong)}>{item.value}</span>
      ) : null}
    </li>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    borderRadius: { default: 28, [PHONE]: 24 },
    backgroundColor: "#1F1315",
    backgroundImage:
      "radial-gradient(90% 70% at 85% 105%, #A3213F 0%, transparent 70%), radial-gradient(70% 60% at 10% 100%, #7A1D35 0%, transparent 70%), linear-gradient(170deg, #2A1617 0%, #1F1315 45%, #5A1A2E 100%)",
    color: "#FFFFFF",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  headText: { display: "grid", gap: 6, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  /* The display title: big, uppercase, heavy and tight (a dot-matrix face in the source). */
  title: { margin: 0, fontSize: { default: 30, [PHONE]: 26 }, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 },
  subtitle: { margin: 0, fontSize: 14, color: "#FFD9DF" },
  action: {
    height: { default: 34, [PHONE]: 44 },
    paddingInline: { default: 14, [PHONE]: 16 },
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "rgba(255,255,255,.12)", ":hover": "rgba(255,255,255,.2)" },
    color: "#FFFFFF",
    font: "inherit",
    fontSize: { default: 13, [PHONE]: 15 },
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    flexShrink: 0,
    transform: { default: null, ":active": "scale(.97)" },
    outlineColor: "#FF7A3D",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  list: { display: "grid", margin: 0, padding: 0, listStyle: "none" },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    paddingBlock: 12,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "rgba(255,255,255,.12)",
  },
  rowWrap: { flexWrap: "wrap" },
  textWrap: { flexBasis: 160 },
  end: { display: "inline-flex", alignItems: "center", gap: 8, marginLeft: "auto", flexShrink: 0 },
  icon: { display: "inline-grid", placeItems: "center", width: 36, height: 36, flexShrink: 0, borderRadius: 999, backgroundColor: "rgba(255,255,255,.12)", color: "#FFFFFF" },
  iconHigh: { backgroundColor: "#FF7A3D", color: "#1E1214" },
  iconDone: { backgroundColor: "#FFFFFF", color: "#1E1214" },
  text: { display: "grid", gap: 2, flexGrow: 1, minWidth: 0 },
  itemTitle: { margin: 0, fontSize: 15, fontWeight: 500 },
  meta: { margin: 0, fontSize: 13, color: "#FFD9DF" },
  tag: {
    display: "inline-flex",
    alignItems: "center",
    height: 24,
    paddingInline: 10,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.12)",
    color: "#FFD9DF",
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
    flexShrink: 0,
  },
  tagStrong: { backgroundColor: "#FF7A3D", color: "#1E1214" },
})
