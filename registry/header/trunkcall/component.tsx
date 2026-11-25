"use client"

import * as stylex from "@stylexjs/stylex"

import type { HeaderProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** A big, thin greeting-size title with a small eyebrow and meta line; actions as pills, the primary in lime. */
export function Header({ title, subtitle, breadcrumb, actions = [], onAction }: HeaderProps) {
  const eyebrow = breadcrumb?.length ? breadcrumb.join(" · ") : null
  return (
    <header {...stylex.props(styles.top)}>
      <div {...stylex.props(styles.title)}>
        {eyebrow ? <p {...stylex.props(styles.eyebrow)}>{eyebrow}</p> : null}
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
        {subtitle ? <p {...stylex.props(styles.meta)}>{subtitle}</p> : null}
      </div>
      {actions.length ? (
        <div {...stylex.props(styles.actions)}>
          {actions.map((a) => (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.button, a.primary ? styles.accent : styles.outline)}>
              {a.label}
            </button>
          ))}
        </div>
      ) : null}
    </header>
  )
}

const styles = stylex.create({
  top: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 16,
    flexWrap: "wrap",
    minWidth: 0,
    color: "#1E2812",
    fontFamily: "inherit",
    lineHeight: 1.45,
  },
  title: { display: "grid", gap: 6, minWidth: 0 },
  eyebrow: { margin: 0, fontSize: 13, fontWeight: 500, color: "#545E47", letterSpacing: "0.01em" },
  h1: { margin: 0, fontSize: { default: 44, [PHONE]: 30 }, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1.05, overflowWrap: "anywhere" },
  meta: { margin: 0, fontSize: 14, color: "#1E2812" },
  actions: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 42,
    paddingInline: 18,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
    outlineColor: "#1E2812",
    outlineOffset: 2,
  },
  accent: { backgroundColor: { default: "#DFF3A6", ":hover": "#D3EB8E" }, color: "#1E2812", fontWeight: 600 },
  outline: { backgroundColor: { default: "rgba(120,128,100,0.10)", ":hover": "rgba(120,128,100,0.17)" }, color: "#1E2812" },
})
