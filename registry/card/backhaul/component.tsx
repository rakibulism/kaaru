"use client"

import * as stylex from "@stylexjs/stylex"

import type { CardProps } from "../_contract"

/** A white card with a hairline and 22px corners, a 17px medium title and a round outlined action. */
export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.button)}>
            {action}
          </button>
        ) : null}
      </header>
      {children}
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    width: "100%",
    minWidth: 0,
    padding: { default: 22, "@media (max-width: 860px)": 18 },
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E6E6EA",
    borderRadius: 22,
    color: "#0C0C0E",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  text: { display: "grid", gap: 4, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 17, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.25 },
  lede: { margin: 0, fontSize: 13, color: "#66666C" },
  button: {
    height: { default: 34, "@media (max-width: 860px)": 44 },
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E6E6EA",
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F5F5F7" },
    color: "#0C0C0E",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#1754EA",
    outlineOffset: 2,
  },
})
