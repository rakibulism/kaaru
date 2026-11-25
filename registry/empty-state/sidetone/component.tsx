"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { EmptyStateProps } from "../_contract"

/** Centered on a charcoal card: an icon, a short title, one line of context and white pill actions. */
export function EmptyState({ icon, title, description, action, secondaryAction, onAction, onSecondaryAction }: EmptyStateProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <span {...stylex.props(styles.icon)}>
        <HugeiconsIcon icon={icon} size={22} strokeWidth={1.6} aria-hidden />
      </span>
      <h2 {...stylex.props(styles.title)}>{title}</h2>
      <p {...stylex.props(styles.text)}>{description}</p>
      {action || secondaryAction ? (
        <div {...stylex.props(styles.actions)}>
          {action ? (
            <button type="button" onClick={onAction} {...stylex.props(styles.btn, styles.solid)}>
              {action}
            </button>
          ) : null}
          {secondaryAction ? (
            <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.btn, styles.ghost)}>
              {secondaryAction}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

const styles = stylex.create({
  card: {
    display: "grid",
    justifyItems: "center",
    gap: 6,
    paddingBlock: 40,
    paddingInline: 24,
    textAlign: "center",
    backgroundColor: "#222222",
    backgroundImage: "radial-gradient(90% 70% at 0% 100%, rgba(215,255,0,0.07), transparent 70%)",
    borderRadius: 28,
    color: "#ffffff",
    fontFamily: "inherit",
  },
  icon: { display: "inline-grid", placeItems: "center", width: 48, height: 48, marginBottom: 6, borderRadius: 999, backgroundColor: "rgba(215,255,0,0.12)", color: "#d7ff00" },
  title: { margin: 0, fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" },
  text: { margin: 0, fontSize: 13, lineHeight: 1.5, color: "#9e9e9e", maxWidth: 300 },
  actions: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 6, marginTop: 12 },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    height: 32,
    paddingInline: 14,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    outlineColor: "#d7ff00",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  solid: { backgroundColor: { default: "#ffffff", ":hover": "#e6e6e6" }, color: "#111111" },
  ghost: { backgroundColor: { default: "transparent", ":hover": "#2c2c2c" }, color: "#9e9e9e" },
})
