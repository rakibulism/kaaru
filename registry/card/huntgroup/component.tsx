"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

import type { CardProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** White tile with a two-tone title (first word ink, the rest light gray), a muted lede and a solid black round arrow. */
export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  const [first, ...rest] = title.split(" ")
  return (
    <section {...stylex.props(styles.panel)} aria-label={title}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 {...stylex.props(styles.title)}>
            <span>{first}</span>
            {rest.length ? <span {...stylex.props(styles.rest)}> {rest.join(" ")}</span> : null}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" aria-label={action} title={action} onClick={onAction} {...stylex.props(styles.round)}>
            <HugeiconsIcon icon={ArrowRight02Icon} size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>
        ) : null}
      </header>
      <div {...stylex.props(styles.body)}>{children}</div>
    </section>
  )
}

const styles = stylex.create({
  panel: {
    position: "relative",
    minWidth: 0,
    boxSizing: "border-box",
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 28, [PHONE]: 22 },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E1E2E4",
    padding: { default: 22, [PHONE]: 18 },
    color: "#151515",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 16 },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: { default: 22, [PHONE]: 20 }, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.15 },
  rest: { color: "#9A9DA2" },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5F6267" },
  round: {
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    width: 40,
    height: 40,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#151515", ":hover": "#2C2C2C" },
    color: "#FFFFFF",
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.94)" },
    transitionProperty: "transform, background-color",
    transitionDuration: "140ms",
  },
  body: { minWidth: 0 },
})
