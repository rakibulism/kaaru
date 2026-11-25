"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import type { QuickActionsProps } from "../_contract"

const PHONE = "@media (max-width: 720px)"

/** Gray rows inside a white panel: a white icon circle, the label and hint, and a black go-circle. */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.list)}>
        {actions.map((a) => (
          <li key={a.id}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.item)}>
              <span {...stylex.props(styles.icon)}>
                <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
              </span>
              <span {...stylex.props(styles.text)}>
                <span {...stylex.props(styles.label)}>{a.label}</span>
                {a.description ? <span {...stylex.props(styles.hint)}>{a.description}</span> : null}
              </span>
              <span aria-hidden {...stylex.props(styles.go)}>
                <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.6} />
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
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    padding: 24,
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 32, [PHONE]: 24 },
    color: "#161616",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 18, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#545454" },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    padding: 10,
    borderWidth: 0,
    borderRadius: 24,
    backgroundColor: { default: "#F6F6F6", ":hover": "#ECECEC" },
    color: "#161616",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    outlineColor: "#161616",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  icon: { display: "inline-grid", placeItems: "center", width: 40, height: 40, flexShrink: 0, borderRadius: 999, backgroundColor: "#FFFFFF" },
  text: { display: "grid", minWidth: 0, flexGrow: 1 },
  label: { fontSize: 15, fontWeight: 500 },
  hint: { fontSize: 12, color: "#545454" },
  go: { display: "inline-grid", placeItems: "center", width: 32, height: 32, flexShrink: 0, borderRadius: 999, backgroundColor: "#161616", color: "#FFFFFF" },
})
