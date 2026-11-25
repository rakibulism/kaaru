"use client"

import * as stylex from "@stylexjs/stylex"

import type { CardProps } from "../_contract"

/** Charcoal squircle card: the title and a softer second line at the same size, an outline pill in the corner. */
export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <div {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.h)}>
          <span>{title}</span>
          <span {...stylex.props(styles.quiet)}>{subtitle}</span>
        </h2>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.pill)}>
            {action}
          </button>
        ) : null}
      </div>
      <div {...stylex.props(styles.body)}>{children}</div>
    </section>
  )
}

const PHONE = "@media (max-width: 860px)"

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 24, [PHONE]: 20 },
    borderRadius: 28,
    backgroundColor: "#18181B",
    color: "#F4F4F6",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 },
  h: { display: "flex", flexDirection: "column", minWidth: 0, margin: 0, fontSize: { default: 22, [PHONE]: 20 }, fontWeight: 400, lineHeight: 1.12, letterSpacing: "-0.02em" },
  quiet: { color: "#8E8E98" },
  pill: {
    flexShrink: 0,
    minHeight: { default: 38, [PHONE]: 44 },
    paddingInline: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#33333A",
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#222226" },
    color: "#F4F4F6",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#DDF247",
    outlineOffset: 2,
    transform: { default: null, ":active": "scale(0.97)" },
  },
  body: { display: "grid", gap: 12, minWidth: 0 },
})
