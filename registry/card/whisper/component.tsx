"use client"

import { useId } from "react"
import * as stylex from "@stylexjs/stylex"

import type { CardProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  const id = useId()
  return (
    <section aria-labelledby={id} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 id={id} {...stylex.props(styles.title)}>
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
    borderRadius: { default: 26, [PHONE]: 24 },
    color: "#15142A",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 3, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 18, fontWeight: 450, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#5D5C70" },
  body: { minWidth: 0 },
  action: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    height: { default: 34, [PHONE]: 44 },
    paddingInline: { default: 14, [PHONE]: 16 },
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#F1F1F5", ":hover": "#E7E7EE" },
    color: "#15142A",
    font: "inherit",
    fontSize: { default: 13, [PHONE]: 14 },
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transform: { default: null, ":active": "scale(.97)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    outlineColor: "#1E63E0",
    outlineOffset: 2,
  },
})
