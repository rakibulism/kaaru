"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { QuickActionsProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** Gray pill chips led by a black circle with a lime icon (desktop); a row of round buttons with short labels (phone). */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  const [first, ...rest] = title.split(" ")
  return (
    <section aria-label={title} {...stylex.props(styles.panel)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span>{first}</span>
          {rest.length ? <span {...stylex.props(styles.titleRest)}> {rest.join(" ")}</span> : null}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.chips)}>
        {actions.map((a) => (
          <li key={a.id} {...stylex.props(styles.chipLi)}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.chip)}>
              <span aria-hidden="true" {...stylex.props(styles.chipIcon)}>
                <HugeiconsIcon icon={a.icon} size={19} strokeWidth={1.6} />
              </span>
              <span {...stylex.props(styles.chipText)}>
                <span {...stylex.props(styles.chipLabel)}>{a.label}</span>
                {a.description ? <span {...stylex.props(styles.chipDetail)}>{a.description}</span> : null}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  panel: {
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
  head: { display: "grid", gap: 4, marginBottom: 16 },
  title: { margin: 0, fontSize: { default: 22, [PHONE]: 20 }, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.15 },
  titleRest: { color: "#9A9DA2" },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5F6267" },
  chips: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: { default: "grid", [PHONE]: "flex" },
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: { default: 8, [PHONE]: 4 },
    overflowX: { default: "visible", [PHONE]: "auto" },
    scrollbarWidth: "none",
    marginInline: { default: 0, [PHONE]: -18 },
    paddingInline: { default: 0, [PHONE]: 12 },
  },
  chipLi: { flexShrink: 0, width: { default: "auto", [PHONE]: 84 } },
  chip: {
    display: "flex",
    flexDirection: { default: "row", [PHONE]: "column" },
    alignItems: "center",
    gap: { default: 12, [PHONE]: 8 },
    width: "100%",
    minHeight: 60,
    boxSizing: "border-box",
    padding: { default: 8, [PHONE]: 4 },
    paddingRight: { default: 16, [PHONE]: 4 },
    borderWidth: 0,
    borderRadius: { default: 999, [PHONE]: 16 },
    backgroundColor: { default: "#F3F3F4", ":hover": "#E8E9EA", [PHONE]: "transparent" },
    color: "#151515",
    font: "inherit",
    textAlign: { default: "left", [PHONE]: "center" },
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.96)" },
    transitionProperty: "transform, background-color",
    transitionDuration: "140ms",
  },
  chipIcon: {
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    width: { default: 44, [PHONE]: 56 },
    height: { default: 44, [PHONE]: 56 },
    borderRadius: 999,
    backgroundColor: "#151515",
    color: "#EDF25C",
  },
  chipText: { display: "grid", gap: 2, minWidth: 0 },
  chipLabel: { fontSize: { default: 14, [PHONE]: 12 }, fontWeight: 600, lineHeight: 1.2 },
  chipDetail: { display: { default: "block", [PHONE]: "none" }, fontSize: 12, color: "#5F6267" },
})
