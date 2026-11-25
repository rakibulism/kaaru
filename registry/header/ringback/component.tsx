"use client"

import * as stylex from "@stylexjs/stylex"

import type { HeaderProps } from "../_contract"

/** The big light title, a context line, and the actions in a white pill bar with one lime primary. */
export function Header({ title, subtitle, breadcrumb, actions = [], onAction }: HeaderProps) {
  const quiet = actions.filter((a) => !a.primary)
  const primary = actions.filter((a) => a.primary)
  const crumbs = breadcrumb?.slice(0, -1) ?? []
  return (
    <div {...stylex.props(styles.wrap)}>
      <div {...stylex.props(styles.title)}>
        {crumbs.length ? (
          <nav aria-label="Breadcrumb">
            <ol {...stylex.props(styles.crumbs)}>
              {crumbs.map((c, i) => (
                <li key={c} {...stylex.props(styles.crumb)}>
                  {i > 0 ? <span aria-hidden>/</span> : null}
                  <span {...stylex.props(i === 0 && styles.strong)}>{c}</span>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
        {subtitle ? <p {...stylex.props(styles.meta)}>{subtitle}</p> : null}
      </div>
      {actions.length ? (
        <div {...stylex.props(styles.actions)}>
          {quiet.length ? (
            <div {...stylex.props(styles.bar)}>
              {quiet.map((a) => (
                <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.seg)}>
                  {a.label}
                </button>
              ))}
            </div>
          ) : null}
          {primary.map((a) => (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.solid)}>
              {a.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

const styles = stylex.create({
  wrap: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    columnGap: 24,
    rowGap: 18,
    flexWrap: "wrap",
    color: "#0B0D0E",
    fontFamily: "inherit",
    minWidth: 0,
  },
  title: { display: "grid", gap: 8, minWidth: 0 },
  crumbs: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 6, fontSize: 13, color: "#5F646C" },
  crumb: { display: "inline-flex", gap: 6 },
  strong: { color: "#0B0D0E", fontWeight: 600 },
  h1: { margin: 0, fontSize: { default: 48, "@media (max-width: 860px)": 36 }, fontWeight: 300, letterSpacing: "-0.035em", lineHeight: 1 },
  meta: { margin: 0, fontSize: 14, color: "#5F646C" },
  actions: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", maxWidth: "100%" },
  bar: { display: "flex", alignItems: "center", gap: 4, flexWrap: "wrap", maxWidth: "100%", padding: 5, borderRadius: 999, backgroundColor: "#FFFFFF" },
  seg: {
    height: 32,
    paddingInline: 14,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#E3E6EC" },
    color: "#5F646C",
    font: "inherit",
    fontSize: 13,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  solid: {
    display: "inline-flex",
    alignItems: "center",
    height: 42,
    paddingInline: 20,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#C3FF00", ":hover": "#B2EB00" },
    color: "#0B0D0E",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transform: { default: null, ":active": "scale(.98)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
  },
})
