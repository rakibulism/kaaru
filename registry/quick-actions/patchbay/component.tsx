"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import type { QuickActionsProps } from "../_contract"

/**
 * Glass tiles in a grid: a round hairline icon and the corner arrow on top, the label and a gray
 * detail line at the bottom.
 */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  const cut = title.indexOf(" ")
  const first = cut < 0 ? title : title.slice(0, cut)
  const rest = cut < 0 ? "" : title.slice(cut + 1)
  return (
    <section {...stylex.props(styles.wrap)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.h2)}>
          {first}
          {rest ? <span {...stylex.props(styles.second)}> {rest}</span> : null}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.grid)}>
        {actions.map((a) => (
          <li key={a.id} {...stylex.props(styles.li)}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.btn)}>
              <span {...stylex.props(styles.top)}>
                <span {...stylex.props(styles.icon)}>
                  <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
                </span>
                <span aria-hidden {...stylex.props(styles.arrow)}>
                  <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.6} />
                </span>
              </span>
              <span {...stylex.props(styles.text)}>
                <span {...stylex.props(styles.label)}>{a.label}</span>
                {a.description ? <span {...stylex.props(styles.detail)}>{a.description}</span> : null}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  wrap: { display: "grid", gap: 16, minWidth: 0, color: "#141316", fontFamily: "inherit" },
  head: { display: "grid", gap: 6 },
  h2: { margin: 0, fontSize: 22, fontWeight: 400, letterSpacing: "-0.01em", lineHeight: 1.08 },
  second: { color: "#66626C" },
  lede: { margin: 0, fontSize: 13, color: "#66626C", lineHeight: 1.4 },
  grid: {
    margin: 0,
    padding: 0,
    listStyle: "none",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
    gap: 12,
  },
  li: { minWidth: 0 },
  btn: {
    display: "grid",
    gap: 22,
    alignContent: "space-between",
    width: "100%",
    height: "100%",
    minHeight: 150,
    boxSizing: "border-box",
    padding: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.9)",
    borderRadius: 16,
    backgroundColor: { default: "rgba(255,255,255,.62)", ":hover": "rgba(255,255,255,.85)" },
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    color: "#141316",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    outlineColor: "#D42E74",
    outlineOffset: 3,
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  top: { display: "flex", alignItems: "flex-start", justifyContent: "space-between" },
  icon: { display: "inline-grid", placeItems: "center", width: 40, height: 40, boxSizing: "border-box", borderRadius: 999, borderWidth: 1, borderStyle: "solid", borderColor: "#D6D2DA" },
  arrow: { display: "inline-flex", color: "#66626C" },
  text: { display: "grid", gap: 4 },
  label: { fontSize: 16, fontWeight: 400, lineHeight: 1.2 },
  detail: { fontSize: 12, color: "#66626C" },
})
