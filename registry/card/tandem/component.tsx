"use client"

import * as stylex from "@stylexjs/stylex"

import type { CardProps } from "../_contract"

/** A soft gray tile on a pale lavender canvas: thin 18px title, muted lede, pill action in the corner. */
export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.text)}>
          <h2 {...stylex.props(s.title)}>{title}</h2>
          <p {...stylex.props(s.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(s.action)}>
            {action}
          </button>
        ) : null}
      </header>
      {children}
    </section>
  )
}

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    minWidth: 0,
    padding: 22,
    backgroundColor: "#E8E7EE",
    borderRadius: 16,
    color: "#0B0B0F",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 14, color: "#5E5D63" },
  action: {
    display: "inline-flex",
    alignItems: "center",
    height: 34,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#D6D5DD",
    borderRadius: 999,
    backgroundColor: { default: "#F4F3F8", ":hover": "#FFFFFF" },
    color: "#0B0B0F",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
    outlineColor: "#7000FF",
    outlineOffset: 2,
  },
})
