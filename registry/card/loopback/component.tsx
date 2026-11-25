"use client"

import * as stylex from "@stylexjs/stylex"

import type { CardProps } from "../_contract"

/** A borderless white card with near-square corners; the action is a quiet gray pill. */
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
    gap: 16,
    width: "100%",
    minWidth: 0,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 15, fontWeight: 400 },
  lede: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5A5A5A" },
  button: {
    height: 32,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#F1F1F1", ":hover": "#E7E7E7" },
    color: "#0A0A0A",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
})
