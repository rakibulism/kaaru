"use client"

import * as stylex from "@stylexjs/stylex"

import type { HeaderProps } from "../_contract"

/** Mono kicker, a two-tone large title (first word ink, the rest gray), a quiet meta line and pill actions. */
export function Header({ title, subtitle, breadcrumb, actions = [], onAction }: HeaderProps) {
  const i = title.indexOf(" ")
  const head = i < 0 ? title : title.slice(0, i)
  const rest = i < 0 ? "" : title.slice(i)
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.titles)}>
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb">
            <ol {...stylex.props(styles.kicker)}>
              {breadcrumb.map((b, n) => (
                <li key={`${b}-${n}`} aria-current={n === breadcrumb.length - 1 ? "page" : undefined} {...stylex.props(styles.crumb)}>
                  {n > 0 ? <span aria-hidden {...stylex.props(styles.sep)}>·</span> : null}
                  {b}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <h1 {...stylex.props(styles.h1)}>
          {head}
          {rest ? <span {...stylex.props(styles.rest)}>{rest}</span> : null}
        </h1>
        {subtitle ? <p {...stylex.props(styles.meta)}>{subtitle}</p> : null}
      </div>
      {actions.length ? (
        <div {...stylex.props(styles.controls)}>
          {actions.map((a) => (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.btn, a.primary ? styles.ink : styles.outline)}>
              {a.label}
            </button>
          ))}
        </div>
      ) : null}
    </header>
  )
}

const PHONE = "@media (max-width: 860px)"

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 20,
    flexWrap: "wrap",
    paddingTop: { default: 8, [PHONE]: 4 },
    paddingBottom: { default: 6, [PHONE]: 2 },
    color: "#111214",
    fontFamily: "inherit",
  },
  titles: { display: "grid", gap: { default: 10, [PHONE]: 6 }, minWidth: 0 },
  kicker: {
    display: "flex",
    flexWrap: "wrap",
    margin: 0,
    padding: 0,
    listStyle: "none",
    fontFamily: '"Geist Mono", ui-monospace, Menlo, monospace',
    fontSize: 11,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#5D5F66",
    lineHeight: 1.3,
  },
  crumb: { display: "inline-flex" },
  sep: { paddingInline: 6 },
  h1: {
    margin: 0,
    fontSize: { default: 44, [PHONE]: 34 },
    fontWeight: 700,
    lineHeight: 1.02,
    letterSpacing: "-0.035em",
    color: "#111214",
    textWrap: "balance",
  },
  rest: { color: "#5D5F66", fontWeight: 500 },
  meta: { margin: 0, fontSize: 14, color: "#5D5F66" },
  controls: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: { default: 40, [PHONE]: 44 },
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 600,
    letterSpacing: "0.005em",
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#111214",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(0.97)" },
  },
  ink: { backgroundColor: { default: "#111214", ":hover": "#2A2C31" }, borderColor: "transparent", color: "#FFFFFF" },
  outline: { backgroundColor: { default: "transparent", ":hover": "#F0F0F1" }, borderColor: "#DCDDE0", color: "#111214" },
})
