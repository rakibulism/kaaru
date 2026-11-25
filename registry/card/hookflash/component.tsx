"use client"

import * as stylex from "@stylexjs/stylex"

import type { CardProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * The plain white card: 28px corners, 22px padding, a 19px title over a muted subtitle, and the
 * corner action as a small tinted pill. Made to sit on a warm blush canvas between louder cards.
 */
export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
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
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    borderRadius: { default: 28, [PHONE]: 24 },
    backgroundColor: "#FFFFFF",
    color: "#1E1214",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 3, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 19, fontWeight: 500, letterSpacing: "-0.005em", lineHeight: 1.25 },
  subtitle: { margin: 0, fontSize: 14, color: "#5E4A4C" },
  action: {
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    height: { default: 34, [PHONE]: 44 },
    paddingInline: { default: 14, [PHONE]: 16 },
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "rgba(90,40,30,.07)", ":hover": "rgba(90,40,30,.12)" },
    color: "#1E1214",
    font: "inherit",
    fontSize: { default: 13, [PHONE]: 15 },
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.97)" },
    outlineColor: "#1E1214",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
})
