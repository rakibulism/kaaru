"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { EmptyStateProps } from "../_contract"

export function EmptyState({ icon, title, description, action, secondaryAction, onAction, onSecondaryAction }: EmptyStateProps) {
  return (
    <section {...stylex.props(styles.root)}>
      <HugeiconsIcon icon={icon} size={22} strokeWidth={1.5} {...stylex.props(styles.icon)} />
      <h2 {...stylex.props(styles.title)}>{title}</h2>
      <p {...stylex.props(styles.description)}>{description}</p>
      {action || secondaryAction ? (
        <div {...stylex.props(styles.actions)}>
          {action ? (
            <button type="button" onClick={onAction} {...stylex.props(styles.button, styles.primary)}>
              {action}
            </button>
          ) : null}
          {secondaryAction ? (
            <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.button)}>
              {secondaryAction}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 8,
    padding: 24,
    minWidth: 0,
    backgroundColor: "#fbfaf7",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#d9d4cb",
    borderRadius: 10,
    color: "#1b1a18",
    fontFamily: "inherit",
  },
  icon: { color: "#8a857d", marginBottom: 4 },
  title: { margin: 0, fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1.25 },
  description: { margin: 0, maxWidth: 420, fontSize: 13, lineHeight: 1.5, color: "#6e6a63" },
  actions: { display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 },
  button: {
    height: 32,
    paddingInline: 12,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#e7e3dc",
    borderRadius: 6,
    backgroundColor: { default: "#ffffff", ":hover": "#f3f0ea" },
    color: "#1b1a18",
    font: "inherit",
    fontSize: 12,
    fontWeight: 500,
    cursor: "pointer",
    outlineOffset: 2,
  },
  primary: { backgroundColor: { default: "#1b1a18", ":hover": "#33312d" }, borderColor: "#1b1a18", color: "#ffffff" },
})
