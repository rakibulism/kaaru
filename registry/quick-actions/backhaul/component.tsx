"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import type { QuickActionsProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** Gray tiles with a round white icon and a corner arrow; on phones, a row of round ink buttons with labels. */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.grid)}>
        {actions.map((a) => (
          <li key={a.id} {...stylex.props(styles.li)}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.tile)}>
              <span aria-hidden {...stylex.props(styles.icon)}>
                <HugeiconsIcon icon={a.icon} size={19} strokeWidth={1.6} />
              </span>
              <span aria-hidden {...stylex.props(styles.corner)}>
                <HugeiconsIcon icon={ArrowUpRight01Icon} size={15} strokeWidth={1.6} />
              </span>
              <span {...stylex.props(styles.label)}>{a.label}</span>
              {a.description ? <span {...stylex.props(styles.detail)}>{a.description}</span> : null}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    width: "100%",
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E6E6EA",
    borderRadius: 22,
    color: "#0C0C0E",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, fontSize: 17, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.25 },
  lede: { margin: 0, fontSize: 13, color: "#66666C" },
  grid: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gridTemplateColumns: { default: "repeat(auto-fill, minmax(170px, 1fr))", [PHONE]: "repeat(4, minmax(0, 1fr))" },
    gap: { default: 10, [PHONE]: 6 },
  },
  li: { display: "flex", minWidth: 0 },
  tile: {
    boxSizing: "border-box",
    position: "relative",
    display: "grid",
    gap: { default: 3, [PHONE]: 8 },
    alignContent: "start",
    justifyItems: { default: "start", [PHONE]: "center" },
    width: "100%",
    minHeight: { default: 112, [PHONE]: 0 },
    padding: { default: 14, [PHONE]: 0 },
    borderWidth: 0,
    borderRadius: 16,
    backgroundColor: { default: "#F5F5F7", ":hover": "#EBEBEE", [PHONE]: "transparent" },
    color: "#0C0C0E",
    font: "inherit",
    textAlign: { default: "start", [PHONE]: "center" },
    cursor: "pointer",
    transitionProperty: "transform, background-color",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.97)" },
    outlineColor: "#1754EA",
    outlineOffset: 2,
  },
  icon: {
    display: "inline-grid",
    placeItems: "center",
    width: { default: 38, [PHONE]: 58 },
    height: { default: 38, [PHONE]: 58 },
    marginBottom: { default: 10, [PHONE]: 0 },
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", [PHONE]: "#0C0C0E" },
    color: { default: "#0C0C0E", [PHONE]: "#FFFFFF" },
  },
  corner: { position: "absolute", top: 14, right: 14, color: "#66666C", display: { default: "block", [PHONE]: "none" } },
  label: { fontSize: { default: 14, [PHONE]: 12.5 }, fontWeight: 500, lineHeight: 1.25, overflowWrap: "anywhere" },
  detail: { fontSize: 12, color: "#66666C", display: { default: "block", [PHONE]: "none" } },
})
