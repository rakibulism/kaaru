"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import type { QuickActionsProps } from "../_contract"

/**
 * A white card holding a faint blue tray inset 8px from its edge. Each shortcut is a white row on a
 * soft hairline: a bare muted icon, the label with a quiet line under it, and a faint chevron.
 */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.tray)}>
        {actions.map((a) => (
          <li key={a.id}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.row)}>
              <span aria-hidden {...stylex.props(styles.icon)}>
                <HugeiconsIcon icon={a.icon} size={19} strokeWidth={1.6} />
              </span>
              <span {...stylex.props(styles.text)}>
                <span {...stylex.props(styles.label)}>{a.label}</span>
                {a.description ? <span {...stylex.props(styles.desc)}>{a.description}</span> : null}
              </span>
              <span aria-hidden {...stylex.props(styles.chev)}>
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
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    width: "100%",
    minWidth: 0,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42, 51, 66, 0.075)",
    borderRadius: 16,
    color: "#2A3342",
    fontFamily: "inherit",
  },
  head: { display: "flex", flexDirection: "column", gap: 2, paddingTop: 18, paddingBottom: 14, paddingInline: 20 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, letterSpacing: "-0.005em", lineHeight: 1.3 },
  subtitle: { margin: 0, fontSize: 12.5, lineHeight: 1.4, color: "#6E7480" },
  tray: {
    display: "grid",
    gap: 2,
    marginTop: 0,
    marginInline: { default: 8, "@media (max-width: 767px)": 6 },
    marginBottom: { default: 8, "@media (max-width: 767px)": 6 },
    padding: { default: 6, "@media (max-width: 767px)": 4 },
    listStyle: "none",
    borderRadius: 14,
    backgroundColor: "color-mix(in srgb, #1D518D 4.5%, #FFFFFF)",
  },
  row: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    minHeight: 50,
    paddingBlock: 9,
    paddingInline: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42, 51, 66, 0.04)",
    backgroundColor: { default: "#FFFFFF", ":hover": "#FAFAFA" },
    color: "#2A3342",
    font: "inherit",
    textAlign: "start",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
    outlineColor: "#3284F6",
    outlineOffset: 1,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  icon: { display: "flex", flexShrink: 0, color: "#5E6673" },
  text: { display: "flex", flexDirection: "column", gap: 1, flexGrow: 1, minWidth: 0, lineHeight: 1.35 },
  label: { fontSize: 13.5, fontWeight: 500 },
  desc: { fontSize: 12.5, color: "#5E6673" },
  chev: { display: "flex", flexShrink: 0, color: "#6E7480" },
})
