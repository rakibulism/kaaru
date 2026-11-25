"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { QuickActionsProps } from "../_contract"

/** A quiet heading over a grid of dark tiles, each a round field icon beside its label and detail. */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  return (
    <section {...stylex.props(styles.wrap)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.sub)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.grid)}>
        {actions.map((a) => (
          <li key={a.id} {...stylex.props(styles.li)}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.item)}>
              <span {...stylex.props(styles.icon)}>
                <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
              </span>
              <span {...stylex.props(styles.text)}>
                <span {...stylex.props(styles.label)}>{a.label}</span>
                {a.description ? <span {...stylex.props(styles.detail)}>{a.description}</span> : null}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  wrap: { boxSizing: "border-box", width: "100%", display: "grid", gap: 10, minWidth: 0, padding: 16, borderRadius: 28, backgroundColor: "#0B0A0D", color: "#F5F4F2", fontFamily: "inherit" },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 15, fontWeight: 400 },
  sub: { margin: 0, fontSize: 13, color: "#A6A3AB", fontWeight: 300 },
  grid: { listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: 12 },
  li: { display: "flex" },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
    padding: 16,
    borderWidth: 0,
    borderRadius: 22,
    backgroundColor: { default: "#141316", ":hover": "#1C1B1F" },
    color: "#F5F4F2",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  icon: { display: "inline-flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, flexShrink: 0, borderRadius: 999, backgroundColor: "#222021", color: "#F5F4F2" },
  text: { display: "grid", minWidth: 0 },
  label: { fontSize: 14, fontWeight: 500 },
  detail: { fontSize: 12, color: "#A6A3AB", fontWeight: 300 },
})
