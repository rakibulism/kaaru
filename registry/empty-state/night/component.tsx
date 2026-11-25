"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { EmptyStateProps } from "../_contract"

export function EmptyState({ icon, title, description, action, secondaryAction, onAction, onSecondaryAction }: EmptyStateProps) {
  return (
    <section {...stylex.props(styles.root)}>
      <span {...stylex.props(styles.iconWrap)}>
        <HugeiconsIcon icon={icon} size={26} strokeWidth={1.4} />
      </span>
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
    alignItems: "center",
    textAlign: "center",
    gap: 12,
    padding: "48px 24px",
    minWidth: 0,
    backgroundColor: "#17181b",
    borderRadius: 18,
    color: "#ececee",
    fontFamily: "inherit",
  },
  iconWrap: { color: "#9db4ff", marginBottom: 8 },
  title: { margin: 0, fontSize: 28, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.2, textWrap: "balance" },
  description: { margin: 0, maxWidth: 400, fontSize: 14, lineHeight: 1.6, color: "#8d9098", textWrap: "pretty" },
  actions: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, marginTop: 12 },
  button: {
    height: 44,
    paddingInline: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#26282c",
    borderRadius: 14,
    backgroundColor: { default: "transparent", ":hover": "#1c1e24" },
    color: "#ececee",
    font: "inherit",
    fontSize: 14,
    cursor: "pointer",
    outlineColor: "#9db4ff",
    outlineOffset: 2,
  },
  primary: { backgroundColor: { default: "#9db4ff", ":hover": "#b4c6ff" }, borderColor: "#9db4ff", color: "#0d1020", fontWeight: 500 },
})
