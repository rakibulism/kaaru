"use client"

import * as stylex from "@stylexjs/stylex"

import type { CardProps } from "../_contract"

export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  return (
    <section {...stylex.props(styles.root)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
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
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
    padding: 16,
    minWidth: 0,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#e7e3dc",
    borderRadius: 10,
    color: "#1b1a18",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 },
  titles: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0 },
  title: { margin: 0, fontSize: 13, fontWeight: 600 },
  subtitle: { margin: 0, fontSize: 12, color: "#8a857d" },
  action: {
    flexShrink: 0,
    height: 24,
    paddingInline: 8,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#e7e3dc",
    borderRadius: 6,
    backgroundColor: { default: "#ffffff", ":hover": "#f3f0ea" },
    color: "#1b1a18",
    font: "inherit",
    fontSize: 11,
    fontWeight: 500,
    cursor: "pointer",
    outlineOffset: 2,
  },
  body: { minWidth: 0 },
})
