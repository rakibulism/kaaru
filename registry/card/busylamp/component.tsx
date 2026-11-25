"use client"

import * as stylex from "@stylexjs/stylex"

import type { CardProps } from "../_contract"

/** Off-white rounded card: two-tone title (first word ink, the rest gray), gray lede, an outline pill in the corner. */
export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  const sp = title.indexOf(" ")
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 {...stylex.props(styles.title)}>
            {sp < 0 ? title : title.slice(0, sp)}
            {sp < 0 ? null : <span {...stylex.props(styles.rest)}>{title.slice(sp)}</span>}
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

const PHONE = "@media (max-width: 860px)"

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: { default: 18, [PHONE]: 14 },
    minWidth: 0,
    paddingBlock: { default: 24, [PHONE]: 18 },
    paddingInline: { default: 24, [PHONE]: 18 },
    borderRadius: { default: 28, [PHONE]: 24 },
    backgroundColor: "#FAFAFA",
    color: "#111214",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 },
  titles: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 20, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em", textWrap: "balance" },
  rest: { color: "#5D5F66", fontWeight: 500 },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5D5F66" },
  action: {
    flexShrink: 0,
    height: { default: 32, [PHONE]: 44 },
    paddingInline: 14,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#DCDDE0",
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#F0F0F1" },
    color: "#111214",
    font: "inherit",
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#111214",
    outlineOffset: 2,
  },
  body: { display: "grid", gap: 14, minWidth: 0 },
})
