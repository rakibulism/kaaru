"use client"

import * as stylex from "@stylexjs/stylex"

import type { HeaderProps } from "../_contract"

const MID = "@media (max-width: 1180px)"
const PHONE = "@media (max-width: 860px)"

/**
 * A page title set large and light on a deep teal hero, with the context underneath and the actions
 * at the bottom right: frosted glass pills, and a white pill for the primary one.
 */
export function Header({ title, subtitle, breadcrumb, actions = [], onAction }: HeaderProps) {
  return (
    <header {...stylex.props(s.wrap)}>
      <div {...stylex.props(s.title)}>
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb">
            <ol {...stylex.props(s.crumbs)}>
              {breadcrumb.map((c, i) => (
                <li key={c} {...stylex.props(s.crumb)} aria-current={i === breadcrumb.length - 1 ? "page" : undefined}>
                  {i > 0 ? <span aria-hidden {...stylex.props(s.sep)}>/</span> : null}
                  {c}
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
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(s.btn, a.primary ? s.light : s.glass)}>
              {a.label}
            </button>
          ))}
        </div>
      ) : null}
    </header>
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
    paddingTop: { default: 28, [PHONE]: 16 },
    paddingBottom: { default: 28, [PHONE]: 20 },
    paddingInline: { default: 32, [PHONE]: 16 },
    backgroundColor: "#0B5E78",
    backgroundImage: "linear-gradient(110deg, #07465A 0%, #0B5E78 55%, #17809C 100%)",
    color: "#FFFFFF",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  title: { display: "grid", gap: 8, minWidth: 0 },
  crumbs: { display: "flex", flexWrap: "wrap", gap: 6, margin: 0, padding: 0, listStyle: "none", fontSize: 13, color: "#D6EEF4" },
  crumb: { display: "inline-flex", gap: 6 },
  sep: { opacity: 0.6 },
  h1: {
    margin: 0,
    fontSize: { default: 60, [MID]: 48, [PHONE]: 38 },
    fontWeight: 400,
    letterSpacing: "-0.03em",
    lineHeight: 1,
    overflowWrap: "anywhere",
  },
  meta: { margin: 0, fontSize: 15, color: "#D6EEF4" },
  actions: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 42,
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.98)" },
    outlineColor: "#FFFFFF",
  },
  glass: {
    borderColor: "rgba(255,255,255,.42)",
    backgroundColor: { default: "rgba(255,255,255,.16)", ":hover": "rgba(255,255,255,.26)" },
    backdropFilter: "blur(14px)",
    color: "#FFFFFF",
  },
  light: { backgroundColor: { default: "#F9FAFA", ":hover": "#EEF2F2" }, color: "#0E1515" },
})
