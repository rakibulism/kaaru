"use client"

import * as stylex from "@stylexjs/stylex"

import type { CardProps } from "../_contract"

/** A near-white paper card with a large radius, a 16px title over a muted subtitle, and a pill action in the corner. */
export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.text)}>
          <h2 {...stylex.props(s.title)}>{title}</h2>
          <p {...stylex.props(s.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(s.btn)}>
            {action}
          </button>
        ) : null}
      </header>
      <div {...stylex.props(s.body)}>{children}</div>
    </section>
  )
}

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 20,
    borderRadius: 22,
    backgroundColor: "#F9FAFA",
    backgroundImage: "linear-gradient(160deg, rgba(255,255,255,.5) 0%, rgba(255,255,255,.18) 45%, rgba(255,255,255,0) 100%)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E8EDED",
    color: "#0E1515",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 4, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#556265" },
  body: { minWidth: 0 },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    height: 32,
    paddingInline: 14,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#DCE3E3",
    borderRadius: 999,
    backgroundColor: { default: "#F9FAFA", ":hover": "#EEF2F2" },
    color: "#0E1515",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.98)" },
    outlineColor: "#006889",
  },
})
