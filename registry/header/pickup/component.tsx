"use client"

import * as stylex from "@stylexjs/stylex"

import type { HeaderProps } from "../_contract"

const MID = "@media (max-width: 1279px)"
const PHONE = "@media (max-width: 767px)"

/** A small date line, a huge light title, then translucent controls with the one navy action. */
export function Header({ title, subtitle, breadcrumb, actions = [], onAction }: HeaderProps) {
  return (
    <header {...stylex.props(styles.head)}>
      {breadcrumb?.length ? (
        <nav aria-label="Breadcrumb" {...stylex.props(styles.date)}>
          {breadcrumb.join(" / ")}
        </nav>
      ) : null}
      {subtitle ? <p {...stylex.props(styles.date)}>{subtitle}</p> : null}
      <h1 {...stylex.props(styles.title)}>{title}</h1>
      {actions.length ? (
        <div {...stylex.props(styles.actions)}>
          {actions.map((a) => (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.btn, a.primary ? styles.solid : styles.outline)}>
              {a.label}
            </button>
          ))}
        </div>
      ) : null}
    </header>
  )
}

const styles = stylex.create({
  head: {
    boxSizing: "border-box",
    display: "grid",
    alignContent: "start",
    gap: 10,
    minWidth: 0,
    width: "100%",
    paddingBlock: 24,
    paddingInline: { default: 32, [PHONE]: 16 },
    backgroundColor: "#F4F1EC",
    color: "#1F201D",
    fontFamily: "inherit",
  },
  date: { margin: 0, fontSize: 14, color: "#585652" },
  title: {
    margin: 0,
    fontSize: { default: 56, [MID]: 48, [PHONE]: 36 },
    fontWeight: 300,
    lineHeight: 1.04,
    letterSpacing: "-0.025em",
    overflowWrap: "anywhere",
  },
  actions: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginTop: 10 },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    flexShrink: 0,
    height: 40,
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 12,
    font: "inherit",
    fontSize: 14,
    fontWeight: 400,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#CC4808",
    outlineOffset: 2,
    transitionProperty: "background-color, color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.98)" },
  },
  solid: { backgroundColor: { default: "#0E2440", ":hover": "#14304F" }, color: "#FFFFFF" },
  outline: { backgroundColor: { default: "rgba(255,255,255,.38)", ":hover": "rgba(255,255,255,.62)" }, color: "#1F201D" },
})
