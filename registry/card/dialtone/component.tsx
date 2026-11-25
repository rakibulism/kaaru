"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import type { CardProps } from "../_contract"

/** Borderless off-white card: a regular-weight title, a light subtitle and a soft round arrow in the corner. */
export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  return (
    <section {...stylex.props(styles.card)} aria-label={title}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" aria-label={action} title={action} onClick={onAction} {...stylex.props(styles.round)}>
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>
        ) : null}
      </header>
      <div {...stylex.props(styles.body)}>{children}</div>
    </section>
  )
}

const styles = stylex.create({
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 24,
    padding: 20,
    display: "grid",
    gap: 16,
    alignContent: "start",
    minWidth: 0,
    color: "#16191d",
    fontFamily: "inherit",
  },
  head: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 },
  titles: { display: "grid", gap: 2, paddingTop: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 17, fontWeight: 400, color: "#0f1114" },
  subtitle: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5d6168" },
  round: {
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    width: 40,
    height: 40,
    padding: 0,
    borderRadius: "50%",
    borderWidth: 0,
    backgroundColor: { default: "#eef0f1", ":hover": "#e4e6e8" },
    color: "#0f1114",
    cursor: "pointer",
    outlineColor: "#0f1114",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.96)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
  },
  body: { minWidth: 0 },
})
