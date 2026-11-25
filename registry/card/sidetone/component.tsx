"use client"

import * as stylex from "@stylexjs/stylex"

import type { CardProps } from "../_contract"

/** A solid charcoal card with big radii and a faint lime glow from the bottom-left corner. */
export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
            {action}
          </button>
        ) : null}
      </header>
      <div {...stylex.props(styles.body)}>{children}</div>
    </section>
  )
}

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    padding: 24,
    backgroundColor: "#222222",
    backgroundImage: "radial-gradient(90% 70% at 0% 100%, rgba(215,255,0,0.07), transparent 70%)",
    borderRadius: 28,
    color: "#ffffff",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 14, color: "#9e9e9e" },
  action: {
    display: "inline-flex",
    alignItems: "center",
    height: 32,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#333333", ":hover": "#404040" },
    color: "#ffffff",
    font: "inherit",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    outlineColor: "#d7ff00",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  body: { minWidth: 0 },
})
