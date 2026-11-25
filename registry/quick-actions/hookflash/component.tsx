"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import type { QuickActionsProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * The deep card (burnt black with a faint ember glow in the corner): a grid of soft glass pills,
 * each with its icon, the label and a short line under it, and a small arrow at the end.
 */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.grid)}>
        {actions.map((a) => (
          <li key={a.id} {...stylex.props(styles.li)}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.item)}>
              <span aria-hidden {...stylex.props(styles.icon)}>
                <HugeiconsIcon icon={a.icon} size={17} strokeWidth={1.6} />
              </span>
              <span {...stylex.props(styles.text)}>
                <span {...stylex.props(styles.label)}>{a.label}</span>
                {a.description ? <span {...stylex.props(styles.desc)}>{a.description}</span> : null}
              </span>
              <span aria-hidden {...stylex.props(styles.go)}>
                <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={1.6} />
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
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    borderRadius: { default: 28, [PHONE]: 24 },
    backgroundColor: "#1F1315",
    backgroundImage: "radial-gradient(120% 80% at 100% 0%, rgba(180,70,50,.35), transparent 60%)",
    color: "#FFF4EE",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3, minWidth: 0 },
  title: { margin: 0, fontSize: 19, fontWeight: 500, letterSpacing: "-0.005em", lineHeight: 1.25 },
  subtitle: { margin: 0, fontSize: 14, color: "#D3BDBE" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8, margin: 0, padding: 0, listStyle: "none" },
  li: { minWidth: 0 },
  item: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
    minHeight: 56,
    paddingBlock: 8,
    paddingLeft: 8,
    paddingRight: 14,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "rgba(255,255,255,.08)", ":hover": "rgba(255,255,255,.14)" },
    color: "#FFF4EE",
    font: "inherit",
    textAlign: "start",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.985)" },
    outlineColor: "#FF7A3D",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  icon: { display: "inline-grid", placeItems: "center", width: 40, height: 40, flexShrink: 0, borderRadius: 999, backgroundColor: "#FFF4EE", color: "#1E1214" },
  text: { display: "grid", gap: 1, flexGrow: 1, minWidth: 0 },
  label: { fontSize: 14, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  desc: { fontSize: 12, color: "#D3BDBE", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  go: { display: "inline-grid", placeItems: "center", flexShrink: 0, color: "#D3BDBE" },
})
