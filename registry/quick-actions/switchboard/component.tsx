"use client"

import { useId } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { QuickActionsProps } from "../_contract"

export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  const id = useId()
  return (
    <section aria-labelledby={id} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 id={id} {...stylex.props(styles.title)}>
          {title}
        </h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.grid)}>
        {actions.map((a) => (
          <li key={a.id} {...stylex.props(styles.li)}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.item)}>
              <span {...stylex.props(styles.icon)}>
                <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
              </span>
              <span {...stylex.props(styles.text)}>
                <span {...stylex.props(styles.label)}>{a.label}</span>
                {a.description ? <span {...stylex.props(styles.hint)}>{a.description}</span> : null}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

const PHONE = "@media (max-width: 600px)"

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
    minWidth: 0,
    padding: 20,
    overflow: "hidden",
    backgroundColor: "#1B2224",
    backgroundImage: "linear-gradient(165deg, rgba(255,255,255,0.035), rgba(255,255,255,0) 55%)",
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.06)",
    color: "#F2F4F3",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 16, fontWeight: 400, letterSpacing: "-0.005em" },
  subtitle: { margin: 0, fontSize: 13, color: "#99A8A3" },
  grid: {
    display: { default: "grid", [PHONE]: "flex" },
    gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
    gap: 10,
    margin: 0,
    padding: 0,
    listStyle: "none",
    overflowX: { default: "visible", [PHONE]: "auto" },
    marginInline: { default: 0, [PHONE]: -20 },
    paddingInline: { default: 0, [PHONE]: 20 },
    scrollbarWidth: "none",
  },
  li: { display: "flex", flexShrink: 0 },
  item: {
    display: "flex",
    flexDirection: { default: "row", [PHONE]: "column" },
    width: { default: "100%", [PHONE]: 104 },
    textAlign: { default: "left", [PHONE]: "center" },
    alignItems: "center",
    gap: 10,
    paddingBlock: { default: 10, [PHONE]: 14 },
    paddingLeft: 10,
    paddingRight: { default: 16, [PHONE]: 10 },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderTopColor: "rgba(255,255,255,0.07)",
    borderRadius: { default: 999, [PHONE]: 22 },
    backgroundColor: { default: "#252D2F", ":hover": "#3A4440" },
    color: "inherit",
    font: "inherit",
    cursor: "pointer",
    outlineColor: "#3DDC68",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "160ms",
  },
  icon: {
    display: "inline-grid",
    placeItems: "center",
    width: { default: 40, [PHONE]: 48 },
    height: { default: 40, [PHONE]: 48 },
    flexShrink: 0,
    borderRadius: 999,
    backgroundColor: "#081014",
    color: "#99A8A3",
    outlineWidth: 1,
    outlineStyle: "dashed",
    outlineColor: "rgba(255,255,255,0.14)",
    outlineOffset: 3,
    transitionProperty: "outline-color, color",
    transitionDuration: "160ms",
  },
  text: { display: "grid", minWidth: 0 },
  label: { fontSize: { default: 14, [PHONE]: 12 }, fontWeight: 400, color: "#F2F4F3" },
  hint: { display: { default: "block", [PHONE]: "none" }, fontSize: 12, color: "#99A8A3" },
})
