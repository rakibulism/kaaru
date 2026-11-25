"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import type { CardProps } from "../_contract"

const PHONE = "@media (max-width: 640px)"

/** A quiet dark card with 28px corners; depth comes from surface steps, not lines or shadows. */
export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.link)}>
            {action}
            <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.6} aria-hidden />
          </button>
        ) : null}
      </header>
      <div {...stylex.props(styles.body)}>{children}</div>
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    padding: { default: 24, [PHONE]: 18 },
    backgroundColor: "#141316",
    borderRadius: 28,
    color: "#F5F4F2",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  text: { display: "grid", gap: 4, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#A6A3AB", fontWeight: 300 },
  link: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    minHeight: 28,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#6ECC64",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    textDecorationLine: { default: "none", ":hover": "underline" },
    textUnderlineOffset: 3,
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: 2,
  },
  body: { display: "flex", flexDirection: "column", gap: 14, minWidth: 0, flexGrow: 1 },
})
