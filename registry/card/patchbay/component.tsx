"use client"

import * as stylex from "@stylexjs/stylex"

import type { CardProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** Frosted glass panel. The title is a two-tone stack: first word in ink, the rest in gray at the same size. */
export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  const cut = title.indexOf(" ")
  const first = cut < 0 ? title : title.slice(0, cut)
  const rest = cut < 0 ? "" : title.slice(cut + 1)
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>
            <span>{first}</span>
            {rest ? <span {...stylex.props(styles.second)}> {rest}</span> : null}
          </h2>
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
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    boxSizing: "border-box",
    padding: { default: 24, [PHONE]: 20 },
    borderRadius: 22,
    color: "#141316",
    fontFamily: "inherit",
    overflow: "hidden",
    isolation: "isolate",
    backgroundColor: "rgba(255,255,255,.62)",
    backdropFilter: "blur(24px) saturate(140%)",
    WebkitBackdropFilter: "blur(24px) saturate(140%)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.9)",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  text: { display: "grid", gap: 6, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, display: "grid", fontSize: { default: 22, [PHONE]: 21 }, fontWeight: 400, lineHeight: 1.08, letterSpacing: "-0.01em" },
  second: { color: "#66626C" },
  lede: { margin: 0, fontSize: 13, color: "#66626C", lineHeight: 1.4 },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    height: { default: 34, [PHONE]: 44 },
    paddingInline: 14,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#D6D2DA",
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "rgba(20,19,22,.05)" },
    color: "#141316",
    font: "inherit",
    fontSize: { default: 13, [PHONE]: 15 },
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#D42E74",
    outlineOffset: 3,
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
})
