"use client"

import { useId } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import type { QuickActionsProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  const id = useId()
  return (
    <section aria-labelledby={id} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 id={id} {...stylex.props(styles.title)}>
          {title}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.grid)}>
        {actions.map((a) => (
          <li key={a.id}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(stylex.defaultMarker(), styles.item)}>
              <span aria-hidden {...stylex.props(styles.icon)}>
                <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} />
              </span>
              <span {...stylex.props(styles.text)}>
                <span {...stylex.props(styles.label)}>{a.label}</span>
                {a.description ? <span {...stylex.props(styles.detail)}>{a.description}</span> : null}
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
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 26, [PHONE]: 24 },
    color: "#15142A",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3 },
  title: { margin: 0, fontSize: 18, fontWeight: 450, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#5D5C70" },
  grid: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
    gap: 8,
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    height: "100%",
    minHeight: 72,
    paddingBlock: 12,
    paddingLeft: 12,
    paddingRight: 14,
    borderWidth: 0,
    borderRadius: 22,
    backgroundColor: { default: "#F1F1F5", ":hover": "#E7E7EE" },
    color: "#15142A",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    transform: { default: null, ":active": "scale(.98)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    outlineColor: "#1E63E0",
    outlineOffset: 2,
  },
  icon: { display: "inline-grid", placeItems: "center", width: 44, height: 44, flexShrink: 0, borderRadius: 999, backgroundColor: "#FFFFFF" },
  text: { display: "grid", gap: 2, flexGrow: 1, minWidth: 0 },
  label: { fontSize: 14, fontWeight: 500 },
  detail: { fontSize: 12, color: "#5D5C70" },
  /* The "go deeper" circle; it slides a step and turns sky blue on hover. */
  go: {
    display: "grid",
    placeItems: "center",
    width: 32,
    height: 32,
    flexShrink: 0,
    borderRadius: 999,
    backgroundColor: { default: "#17162B", [stylex.when.ancestor(":hover")]: "#1E63E0" },
    color: "#FFFFFF",
    transform: { default: null, [stylex.when.ancestor(":hover")]: "translateX(3px)" },
    transitionProperty: "transform, background-color",
    transitionDuration: "160ms",
  },
})
