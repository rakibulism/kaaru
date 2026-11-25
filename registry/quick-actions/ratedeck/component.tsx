"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import type { QuickActionsProps } from "../_contract"

/** A row of paper pill tiles: a solid teal icon circle, the job and its detail, and an out arrow. */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  return (
    <section {...stylex.props(s.wrap)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.h2)}>{title}</h2>
        <p {...stylex.props(s.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(s.grid)}>
        {actions.map((a) => (
          <li key={a.id} {...stylex.props(s.cell)}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(s.btn)}>
              <span aria-hidden {...stylex.props(s.icon)}>
                <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.5} />
              </span>
              <span {...stylex.props(s.text)}>
                <span {...stylex.props(s.label)}>{a.label}</span>
                {a.description ? <span {...stylex.props(s.detail)}>{a.description}</span> : null}
              </span>
              <span aria-hidden {...stylex.props(s.go)}>
                <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.5} />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

const s = stylex.create({
  wrap: { display: "grid", gap: 12, minWidth: 0, color: "#0E1515", fontFamily: "inherit", fontSize: 14, lineHeight: 1.45 },
  head: { display: "grid", gap: 4, paddingInline: 4 },
  h2: { margin: 0, fontSize: 16, fontWeight: 500 },
  lede: { margin: 0, fontSize: 13, color: "#556265" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
    gap: 8,
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  cell: { minWidth: 0 },
  btn: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    width: "100%",
    height: "100%",
    padding: 14,
    paddingRight: 18,
    borderRadius: 22,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E8EDED",
    backgroundColor: { default: "#F4F7F7", ":hover": "#F9FAFA" },
    color: "#0E1515",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "160ms",
    outlineColor: "#006889",
  },
  icon: { display: "inline-grid", placeItems: "center", width: 44, height: 44, flexShrink: 0, borderRadius: 999, backgroundColor: "#006889", color: "#FFFFFF" },
  text: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1 },
  label: { fontSize: 15, fontWeight: 500 },
  detail: { fontSize: 13, color: "#556265" },
  go: { display: "inline-flex", flexShrink: 0, color: "#556265" },
})
