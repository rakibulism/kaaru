"use client"

import * as stylex from "@stylexjs/stylex"

import type { HeaderProps } from "../_contract"

/** A large thin display title on the canvas with a muted line under it, and round pill buttons to the right. */
export function Header({ title, subtitle, breadcrumb, actions = [], onAction }: HeaderProps) {
  return (
    <div {...stylex.props(s.wrap)}>
      <div {...stylex.props(s.title)}>
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb">
            <ol {...stylex.props(s.crumbs)}>
              {breadcrumb.map((b, i) => (
                <li key={b} aria-current={i === breadcrumb.length - 1 ? "page" : undefined} {...stylex.props(s.crumb)}>
                  {i ? <span aria-hidden {...stylex.props(s.sep)}>/</span> : null}
                  {b}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <h1 {...stylex.props(s.h1)}>{title}</h1>
        {subtitle ? <p {...stylex.props(s.meta)}>{subtitle}</p> : null}
      </div>
      {actions.length ? (
        <div {...stylex.props(s.actions)}>
          {actions.map((a) => (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(s.btn, a.primary ? s.solid : s.outline)}>
              {a.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

const s = stylex.create({
  wrap: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 20,
    flexWrap: "wrap",
    minWidth: 0,
    paddingBlock: 8,
    backgroundColor: "#F2F1F6",
    color: "#0B0B0F",
    fontFamily: "inherit",
  },
  title: { display: "grid", gap: 8, minWidth: 0 },
  crumbs: { display: "flex", flexWrap: "wrap", gap: 6, margin: 0, padding: 0, listStyle: "none", fontSize: 13, color: "#5E5D63" },
  crumb: { display: "inline-flex", alignItems: "center", gap: 6 },
  sep: { color: "#A3A2AA" },
  h1: { margin: 0, fontSize: "clamp(38px, 6vw, 52px)", fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 1 },
  meta: { margin: 0, fontSize: 15, color: "#5E5D63" },
  actions: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 42,
    paddingInline: 18,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 15,
    fontWeight: 400,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
    outlineColor: "#7000FF",
    outlineOffset: 2,
  },
  solid: { backgroundColor: { default: "#0B0B0F", ":hover": "#2B2A31" }, color: "#FFFFFF" },
  outline: { borderColor: "#D6D5DD", backgroundColor: { default: "#F4F3F8", ":hover": "#FFFFFF" }, color: "#0B0B0F" },
})
