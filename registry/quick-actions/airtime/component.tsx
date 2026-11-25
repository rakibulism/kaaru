"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { QuickActionsProps } from "../_contract"

/** Charcoal band card of round hairline icon wells with small centered labels underneath. */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <h2 {...stylex.props(styles.h)}>
        <span>{title}</span>
        <span {...stylex.props(styles.quiet)}>{subtitle}</span>
      </h2>
      <ul {...stylex.props(styles.grid)}>
        {actions.map((a) => (
          <li key={a.id}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.item)}>
              <span aria-hidden {...stylex.props(styles.icon)}>
                <HugeiconsIcon icon={a.icon} size={20} strokeWidth={1.5} />
              </span>
              <span {...stylex.props(styles.label)}>{a.label}</span>
              {a.description ? <span {...stylex.props(styles.detail)}>{a.description}</span> : null}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "grid",
    gap: 16,
    minWidth: 0,
    padding: 24,
    borderRadius: 28,
    backgroundColor: "#1B1B1F",
    color: "#F4F4F6",
    fontFamily: "inherit",
  },
  h: { display: "flex", flexDirection: "column", margin: 0, fontSize: 22, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.12 },
  quiet: { color: "#A9A9B2" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(76px, 1fr))",
    gap: 8,
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  item: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    width: "100%",
    paddingBlock: 6,
    paddingInline: 2,
    borderWidth: 0,
    borderRadius: 20,
    backgroundColor: { default: "transparent", ":hover": "#26262B" },
    color: "#F4F4F6",
    font: "inherit",
    textAlign: "center",
    cursor: "pointer",
    outlineColor: "#DDF247",
    outlineOffset: 2,
    transform: { default: null, ":active": "scale(0.97)" },
  },
  icon: {
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    width: 52,
    height: 52,
    borderRadius: 999,
    backgroundColor: "#26262B",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#35353C",
  },
  label: { fontSize: 12, lineHeight: 1.2 },
  detail: { fontSize: 11, lineHeight: 1.2, color: "#A9A9B2" },
})
