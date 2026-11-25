"use client"

import * as stylex from "@stylexjs/stylex"

import type { HeaderProps } from "../_contract"

const MID = "@media (max-width: 1180px)"
const PHONE = "@media (max-width: 860px)"

export function Header({ title, subtitle, breadcrumb = [], actions = [], onAction }: HeaderProps) {
  const trail = breadcrumb.slice(0, -1)
  const here = breadcrumb[breadcrumb.length - 1]
  return (
    <header {...stylex.props(styles.wrap)}>
      <div {...stylex.props(styles.title)}>
        {breadcrumb.length ? (
          <nav aria-label="Breadcrumb">
            <p {...stylex.props(styles.crumb)}>
              {trail.map((c) => (
                <span key={c}>{c} · </span>
              ))}
              <span aria-current="page" {...stylex.props(styles.crumbOn)}>
                {here}
              </span>
            </p>
          </nav>
        ) : null}
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
      </div>
      {subtitle || actions.length ? (
        <div {...stylex.props(styles.right)}>
          {subtitle ? (
            <p {...stylex.props(styles.live)}>
              <span aria-hidden {...stylex.props(styles.pulse)} />
              <span>{subtitle}</span>
            </p>
          ) : null}
          {actions.map((a) => (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.button, a.primary ? styles.solid : styles.outline)}>
              {a.label}
            </button>
          ))}
        </div>
      ) : null}
    </header>
  )
}

const breathe = stylex.keyframes({ "0%, 100%": { opacity: 1, transform: "scale(1)" }, "50%": { opacity: 0.4, transform: "scale(.8)" } })

const styles = stylex.create({
  wrap: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: { default: 16, [PHONE]: 12 },
    flexWrap: "wrap",
    minWidth: 0,
    color: "#15142A",
    fontFamily: "inherit",
  },
  title: { display: "grid", gap: { default: 6, [PHONE]: 2 }, minWidth: 0 },
  crumb: { margin: 0, fontSize: 14, color: "#3E3D52" },
  crumbOn: { color: "#15142A", fontWeight: 500 },
  h1: {
    margin: 0,
    fontSize: { default: 76, [MID]: 60, [PHONE]: 40 },
    fontWeight: 300,
    letterSpacing: "-0.04em",
    lineHeight: 0.98,
    overflowWrap: "anywhere",
  },
  right: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", minWidth: 0 },
  live: {
    display: "inline-flex",
    alignItems: "center",
    gap: 9,
    minHeight: { default: 40, [PHONE]: 44 },
    margin: 0,
    paddingBlock: 6,
    paddingInline: 14,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.78)",
    fontSize: 13,
    color: "#5D5C70",
    minWidth: 0,
    boxSizing: "border-box",
  },
  pulse: {
    width: 8,
    height: 8,
    flexShrink: 0,
    borderRadius: 999,
    backgroundColor: "#33A065",
    animationName: breathe,
    animationDuration: "2s",
    animationIterationCount: "infinite",
  },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    flexShrink: 0,
    height: { default: 40, [PHONE]: 44 },
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: { default: 14, [PHONE]: 15 },
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transform: { default: null, ":active": "scale(.97)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    outlineColor: "#1E63E0",
    outlineOffset: 2,
  },
  solid: { backgroundColor: { default: "#1E63E0", ":hover": "#1A56C4" }, color: "#FFFFFF" },
  outline: { backgroundColor: { default: "rgba(255,255,255,.78)", ":hover": "#FFFFFF" }, color: "#15142A" },
})
