"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { QuickActionsProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** Field tiles with a round white icon (the first one ink); on phones, a wallet-style row of round buttons. */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.grid)}>
        {actions.map((a, i) => (
          <li key={a.id} {...stylex.props(styles.li)}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.btn)}>
              <span aria-hidden {...stylex.props(styles.icon, i === 0 && styles.first)}>
                <HugeiconsIcon icon={a.icon} size={20} strokeWidth={1.6} />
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
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: { default: 20, [PHONE]: 16 },
    width: "100%",
    minWidth: 0,
    padding: { default: 24, [PHONE]: 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3 },
  title: { margin: 0, fontSize: { default: 18, [PHONE]: 17 }, fontWeight: 400, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#62625C" },
  grid: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: { default: "grid", [PHONE]: "flex" },
    gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
    gap: { default: 10, [PHONE]: 4 },
    overflowX: { default: "visible", [PHONE]: "auto" },
    scrollSnapType: { default: "none", [PHONE]: "x proximity" },
    scrollbarWidth: "none",
    overscrollBehaviorX: "contain",
  },
  li: { flexShrink: 0, width: { default: "auto", [PHONE]: 84 }, scrollSnapAlign: "start" },
  btn: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: { default: "row", [PHONE]: "column" },
    alignItems: "center",
    gap: { default: 12, [PHONE]: 8 },
    width: "100%",
    minHeight: { default: 64, [PHONE]: 96 },
    paddingInline: { default: 12, [PHONE]: 4 },
    paddingBlock: 8,
    borderWidth: 0,
    borderRadius: 14,
    backgroundColor: { default: "#F4F4F1", ":hover": "#EAEAE6", [PHONE]: "transparent" },
    color: "#0A0A0A",
    font: "inherit",
    fontSize: 14,
    textAlign: { default: "start", [PHONE]: "center" },
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.96)" },
  },
  icon: {
    display: "inline-grid",
    placeItems: "center",
    width: { default: 44, [PHONE]: 58 },
    height: { default: 44, [PHONE]: 58 },
    flexShrink: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", [PHONE]: "#F4F4F1" },
  },
  first: { backgroundColor: { default: "#0A0A0A", [PHONE]: "#0A0A0A" }, color: "#FFFFFF" },
  text: { display: "grid", gap: 2, minWidth: 0 },
  label: { fontSize: { default: 14, [PHONE]: 12 }, lineHeight: 1.25 },
  detail: { display: { default: "block", [PHONE]: "none" }, fontSize: 12, color: "#62625C", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
})
