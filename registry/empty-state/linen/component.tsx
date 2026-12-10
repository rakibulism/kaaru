"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { EmptyStateProps } from "../_contract"

/**
 * Quiet and centered on a white panel: a bare muted icon, a medium title, one faint line, then the one
 * recommended action as a deep blue pill with the alternative as an underlined text link.
 */
export function EmptyState({ icon, title, description, action, secondaryAction, onAction, onSecondaryAction }: EmptyStateProps) {
  return (
    <section {...stylex.props(styles.panel)}>
      <span aria-hidden {...stylex.props(styles.icon)}>
        <HugeiconsIcon icon={icon} size={20} strokeWidth={1.6} />
      </span>
      <h2 {...stylex.props(styles.title)}>{title}</h2>
      <p {...stylex.props(styles.text)}>{description}</p>
      {action || secondaryAction ? (
        <div {...stylex.props(styles.actions)}>
          {action ? (
            <button type="button" onClick={onAction} {...stylex.props(styles.focus, styles.primary)}>
              {action}
            </button>
          ) : null}
          {secondaryAction ? (
            <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.focus, styles.link)}>
              {secondaryAction}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

const styles = stylex.create({
  panel: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    width: "100%",
    paddingBlock: 36,
    paddingInline: 24,
    textAlign: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42, 51, 66, 0.075)",
    borderRadius: 16,
    color: "#5E6673",
    fontFamily: "inherit",
  },
  icon: { display: "flex", marginBottom: 2 },
  title: { margin: 0, fontSize: 14, fontWeight: 500, lineHeight: 1.35, color: "#2A3342", textWrap: "balance" },
  text: { margin: 0, maxWidth: 340, fontSize: 12.5, lineHeight: 1.45, color: "#6E7480", textWrap: "pretty" },
  actions: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 14, marginTop: 12 },
  focus: {
    font: "inherit",
    cursor: "pointer",
    whiteSpace: "nowrap",
    outlineColor: "#3284F6",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  primary: {
    display: "inline-flex",
    alignItems: "center",
    height: { default: 32, "@media (pointer: coarse)": 44 },
    paddingInline: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: "#1D518D", ":hover": "#245FA3" },
    backgroundColor: { default: "#1D518D", ":hover": "#245FA3" },
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: 500,
    transitionProperty: "background-color, border-color",
    transitionDuration: "140ms",
  },
  link: {
    padding: 0,
    borderWidth: 0,
    borderRadius: 4,
    backgroundColor: "transparent",
    color: { default: "#2A3342", ":hover": "#5E6673" },
    fontSize: 13,
    fontWeight: 500,
    textDecoration: "underline",
    textUnderlineOffset: 3,
    textDecorationColor: "rgba(42, 51, 66, 0.11)",
  },
})
