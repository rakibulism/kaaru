"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRight01Icon, GridViewIcon } from "@hugeicons/core-free-icons"

import type { QuickActionsProps } from "../_contract"

/** Gray tiles with a round white icon, a corner arrow, and the label over a muted detail line. */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <HugeiconsIcon icon={GridViewIcon} size={16} strokeWidth={1.6} aria-hidden />
          {title}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.grid)}>
        {actions.map((a) => (
          <li key={a.id} {...stylex.props(styles.li)}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.tile)}>
              <span aria-hidden {...stylex.props(styles.icon)}>
                <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} />
              </span>
              <span {...stylex.props(styles.text)}>
                <span {...stylex.props(styles.label)}>{a.label}</span>
                {a.description ? <span {...stylex.props(styles.detail)}>{a.description}</span> : null}
              </span>
              <span aria-hidden {...stylex.props(styles.arrow)}>
                <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={1.6} />
              </span>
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
    gap: 16,
    width: "100%",
    minWidth: 0,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 400 },
  lede: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5A5A5A" },
  grid: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gridTemplateColumns: { default: "repeat(auto-fill, minmax(200px, 1fr))", "@media (max-width: 480px)": "minmax(0, 1fr)" },
    gap: 8,
  },
  li: { display: "flex", minWidth: 0 },
  tile: {
    boxSizing: "border-box",
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
    padding: 12,
    paddingRight: 28,
    borderWidth: 0,
    borderRadius: 3,
    backgroundColor: { default: "#F1F1F1", ":hover": "#E7E7E7" },
    color: "#0A0A0A",
    font: "inherit",
    textAlign: "start",
    minWidth: 0,
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  icon: { display: "inline-grid", placeItems: "center", width: 34, height: 34, flexShrink: 0, borderRadius: 999, backgroundColor: "#FFFFFF" },
  text: { display: "grid", minWidth: 0 },
  label: { fontSize: 13, fontWeight: 400 },
  detail: { fontSize: 12, fontWeight: 300, color: "#5A5A5A", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  arrow: { position: "absolute", top: 10, right: 10, display: "inline-flex" },
})
