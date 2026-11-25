"use client"

import * as stylex from "@stylexjs/stylex"

import type { CardProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>
            <span aria-hidden {...stylex.props(styles.square)} />
            {title}
          </h2>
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
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    color: "#1B1A1D",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 4, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, display: "flex", alignItems: "center", gap: 10, fontSize: 16, fontWeight: 400, letterSpacing: "-0.01em" },
  square: { width: 16, height: 16, flexShrink: 0, borderRadius: 5, backgroundColor: "#FF6A00" },
  lede: { margin: 0, fontSize: 13, color: "#6B6B70", paddingLeft: 26 },
  action: {
    display: "inline-flex",
    alignItems: "center",
    height: { default: 34, [PHONE]: 44 },
    paddingInline: { default: 14, [PHONE]: 16 },
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E4E4E6",
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F2F2F3" },
    color: "#1B1A1D",
    font: "inherit",
    fontSize: { default: 13, [PHONE]: 14 },
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#FF6A00",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  body: { minWidth: 0 },
})
