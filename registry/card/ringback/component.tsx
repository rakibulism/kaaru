"use client"

import * as stylex from "@stylexjs/stylex"

import type { CardProps } from "../_contract"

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
      {children}
    </section>
  )
}

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    minWidth: 0,
    padding: 22,
    backgroundColor: "#F9FAFC",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    borderRadius: 28,
    color: "#0B0D0E",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#5F646C" },
  action: {
    display: "inline-flex",
    alignItems: "center",
    height: 32,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E3E6EB",
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#EEF0F4" },
    color: "#0B0D0E",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
})
