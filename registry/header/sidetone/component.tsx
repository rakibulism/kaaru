"use client"

import * as stylex from "@stylexjs/stylex"

import type { HeaderProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const SMALL = "@media (max-width: 560px)"

/** A blue-violet hero card: a big bold title over a deep gradient, with white pill actions. */
export function Header({ title, subtitle, breadcrumb, actions = [], onAction }: HeaderProps) {
  return (
    <header {...stylex.props(styles.head)}>
      <div {...stylex.props(styles.text)}>
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb">
            <ol {...stylex.props(styles.crumbs)}>
              {breadcrumb.map((c, i) => (
                <li key={c} {...stylex.props(styles.crumb)} aria-current={i === breadcrumb.length - 1 ? "page" : undefined}>
                  {i > 0 ? <span aria-hidden {...stylex.props(styles.sep)}>/</span> : null}
                  {c}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div {...stylex.props(styles.titles)}>
          <h1 {...stylex.props(styles.h1)}>{title}</h1>
          {subtitle ? <p {...stylex.props(styles.sub)}>{subtitle}</p> : null}
        </div>
      </div>
      {actions.length ? (
        <div {...stylex.props(styles.controls)}>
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
    position: "relative",
    overflow: "hidden",
    display: "flex",
    flexWrap: "wrap",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 20,
    minHeight: { default: 220, [SMALL]: 0 },
    padding: { default: 32, [SMALL]: 22 },
    borderRadius: 28,
    backgroundColor: "#1c3f78",
    backgroundImage:
      "linear-gradient(90deg, rgba(8,14,30,0.62) 0%, rgba(8,14,30,0.40) 60%, rgba(8,14,30,0.22) 100%), linear-gradient(0deg, rgba(8,14,30,0.40) 0%, transparent 60%), linear-gradient(135deg, #6a80d4 0%, #3b50be 100%)",
    color: "#ffffff",
    fontFamily: "inherit",
  },
  text: { display: "grid", gap: 10, minWidth: 0, alignSelf: "stretch", alignContent: "space-between" },
  crumbs: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 6, fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,0.78)" },
  crumb: { display: "inline-flex", alignItems: "center", gap: 6 },
  sep: { opacity: 0.6 },
  titles: { display: "grid", gap: 10 },
  h1: { margin: 0, fontSize: { default: 48, [SMALL]: 34 }, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05 },
  sub: { margin: 0, fontSize: 16, fontWeight: 500, maxWidth: 520 },
  controls: {
    display: { default: "flex", [PHONE]: "grid" },
    gridTemplateColumns: "1fr 1fr",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
    width: { default: "auto", [PHONE]: "100%" },
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 44,
    paddingInline: 20,
    width: { default: "auto", [PHONE]: "100%" },
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#ffffff",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  solid: { borderColor: "transparent", backgroundColor: { default: "#ffffff", ":hover": "#e6e6e6" }, color: "#111111" },
  outline: { borderColor: "rgba(255,255,255,0.45)", backgroundColor: { default: "transparent", ":hover": "rgba(255,255,255,0.14)" }, color: "#ffffff" },
})
