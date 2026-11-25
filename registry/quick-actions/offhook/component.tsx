"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import type { QuickActionsProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * A stack of white tile buttons in the warm tray: a round gray icon, the label and its detail,
 * and a small round arrow at the end. Tiles press in slightly when tapped.
 */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.grid)}>
        {actions.map((q) => (
          <li key={q.id}>
            <button type="button" onClick={() => onAction?.(q.id)} {...stylex.props(styles.btn)}>
              <span {...stylex.props(styles.icon)}>
                <HugeiconsIcon icon={q.icon} size={17} strokeWidth={1.6} aria-hidden />
              </span>
              <span {...stylex.props(styles.text)}>
                <span {...stylex.props(styles.label)}>{q.label}</span>
                {q.description ? <span {...stylex.props(styles.detail)}>{q.description}</span> : null}
              </span>
              <span aria-hidden {...stylex.props(styles.go)}>
                <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.6} />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#F8F7F3",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    borderRadius: { default: 28, [PHONE]: 24 },
    color: "#141312",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3, minWidth: 0 },
  title: { margin: 0, fontSize: 19, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.2 },
  lede: { margin: 0, fontSize: 13, color: "#5F5D57" },
  grid: { display: "grid", gap: 8, margin: 0, padding: 0, listStyle: "none" },
  btn: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    minHeight: 56,
    padding: 12,
    borderWidth: 0,
    borderRadius: 18,
    backgroundColor: { default: "#FFFFFF", ":hover": "#EDECE7" },
    color: "#141312",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
    outlineColor: "#141312",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  icon: { display: "inline-grid", placeItems: "center", width: 40, height: 40, flexShrink: 0, borderRadius: 999, backgroundColor: "#EDECE7" },
  go: {
    display: "inline-grid",
    placeItems: "center",
    width: 32,
    height: 32,
    marginLeft: "auto",
    flexShrink: 0,
    borderRadius: 999,
    backgroundColor: "#EDECE7",
    color: "#141312",
  },
  text: { display: "grid", gap: 2, minWidth: 0 },
  label: { fontSize: 14, fontWeight: 600 },
  detail: { fontSize: 12, color: "#5F5D57" },
})
