"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { QuickActionsProps } from "../_contract"

/** A row of soft gray tiles, each a button with a rounded icon square and a label over a muted detail. */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  return (
    <section {...stylex.props(s.wrap)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.h2)}>{title}</h2>
        <p {...stylex.props(s.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(s.grid)}>
        {actions.map((a) => (
          <li key={a.id} {...stylex.props(s.li)}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(s.btn)}>
              <span {...stylex.props(s.icon)}>
                <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
              </span>
              <span {...stylex.props(s.text)}>
                <span {...stylex.props(s.label)}>{a.label}</span>
                {a.description ? <span {...stylex.props(s.detail)}>{a.description}</span> : null}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

const s = stylex.create({
  wrap: { display: "grid", gap: 10, minWidth: 0, color: "#0B0B0F", fontFamily: "inherit", lineHeight: 1.45 },
  head: { display: "grid", gap: 2 },
  h2: { margin: 0, fontSize: 18, fontWeight: 400 },
  lede: { margin: 0, fontSize: 14, color: "#5E5D63" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 8, margin: 0, padding: 0, listStyle: "none" },
  li: { minWidth: 0 },
  btn: {
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    width: "100%",
    height: "100%",
    padding: 22,
    borderWidth: 0,
    borderRadius: 16,
    backgroundColor: { default: "#E8E7EE", ":hover": "#F4F3F8" },
    color: "#0B0B0F",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
    WebkitTapHighlightColor: "transparent",
    outlineColor: "#7000FF",
    outlineOffset: 2,
  },
  icon: { display: "inline-grid", placeItems: "center", width: 36, height: 36, flexShrink: 0, borderRadius: 10, backgroundColor: "#F4F3F8" },
  text: { display: "grid", gap: 4, minWidth: 0 },
  label: { fontSize: 16 },
  detail: { fontSize: 13, color: "#5E5D63" },
})
