"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { QuickActionsProps } from "../_contract"

/** A wrap of round-ended pills, each led by its icon, in an off-white card. */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  return (
    <section {...stylex.props(styles.card)} aria-label={title}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.row)}>
        {actions.map((a) => (
          <li key={a.id}>
            <button type="button" title={a.description} onClick={() => onAction?.(a.id)} {...stylex.props(styles.pill)}>
              <HugeiconsIcon icon={a.icon} size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>{a.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 24,
    padding: 20,
    display: "grid",
    gap: 16,
    alignContent: "start",
    minWidth: 0,
    color: "#0f1114",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2, paddingTop: 4 },
  title: { margin: 0, fontSize: 17, fontWeight: 400, color: "#0f1114" },
  subtitle: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5d6168" },
  row: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 8 },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 40,
    paddingInline: 16,
    borderRadius: 999,
    borderWidth: 0,
    whiteSpace: "nowrap",
    font: "inherit",
    fontSize: 14,
    fontWeight: 400,
    color: "#0f1114",
    cursor: "pointer",
    backgroundColor: { default: "#eef0f1", ":hover": "#e4e6e8" },
    outlineColor: "#0f1114",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.98)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
  },
})
