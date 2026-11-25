"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import type { QuickActionsProps } from "../_contract"

/** A tile grid led by a full-width lime tile; the rest are soft field tiles with a corner arrow. */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.grid)}>
        {actions.map((a, i) => {
          const first = i === 0
          return (
            <li key={a.id} {...stylex.props(styles.li, first && styles.liFirst)}>
              <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.tile, first && styles.tileFirst)}>
                <span {...stylex.props(styles.icon, first && styles.iconFirst)}>
                  <HugeiconsIcon icon={a.icon} size={20} strokeWidth={1.6} aria-hidden />
                </span>
                <span {...stylex.props(styles.text)}>
                  <span {...stylex.props(styles.label, first && styles.labelFirst)}>{a.label}</span>
                  {a.description ? <span {...stylex.props(styles.detail, first && styles.detailFirst)}>{a.description}</span> : null}
                </span>
                <span aria-hidden {...stylex.props(styles.go, first && styles.goFirst)}>
                  <HugeiconsIcon icon={ArrowUpRight01Icon} size={15} strokeWidth={1.6} />
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  card: { boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 18, minWidth: 0, padding: { default: 22, "@media (max-width: 480px)": 18 }, backgroundColor: "#FFFFFF", borderRadius: 28, color: "#111111", fontFamily: "inherit" },
  head: { display: "grid", gap: 3 },
  title: { margin: 0, fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#696969" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 8, margin: 0, padding: 0, listStyle: "none" },
  li: { minWidth: 0 },
  liFirst: { gridColumn: "1 / -1" },
  tile: {
    position: "relative",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 18,
    width: "100%",
    height: "100%",
    minHeight: 112,
    padding: 14,
    borderWidth: 0,
    borderRadius: 20,
    backgroundColor: { default: "#F7F8F3", ":hover": "#EEF0E6" },
    color: "#111111",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  tileFirst: { flexDirection: "row", alignItems: "center", minHeight: 84, color: "#111111", backgroundColor: { default: "#DCFF44", ":hover": "#CFF22F" } },
  icon: { display: "inline-grid", placeItems: "center", width: 42, height: 42, flexShrink: 0, borderRadius: 14, backgroundColor: "#FFFFFF", color: "#111111" },
  iconFirst: { backgroundColor: "#1A1A1C", color: "#DCFF44" },
  text: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, paddingRight: 30 },
  label: { fontSize: 15, fontWeight: 600, lineHeight: 1.25 },
  labelFirst: { fontSize: 18 },
  detail: { fontSize: 12, color: "#696969" },
  detailFirst: { color: "#111111" },
  go: { position: "absolute", top: 14, right: 14, display: "inline-grid", placeItems: "center", width: 28, height: 28, borderRadius: 999, backgroundColor: "#FFFFFF" },
  goFirst: { position: "static", flexShrink: 0, width: 40, height: 40, backgroundColor: "#1A1A1C", color: "#DCFF44" },
})
