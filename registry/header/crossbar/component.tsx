"use client"

import * as stylex from "@stylexjs/stylex"

import type { HeaderProps } from "../_contract"

const PHONE = "@media (max-width: 720px)"

/** A huge light-weight title on charcoal, one meta line, and pill actions: white for the main one, outlined for the rest. */
export function Header({ title, subtitle, breadcrumb, actions = [], user, onAction }: HeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.text)}>
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb">
            <ol {...stylex.props(styles.crumbs)}>
              {breadcrumb.map((c, i) => (
                <li key={`${c}-${i}`} {...stylex.props(styles.crumb)} aria-current={i === breadcrumb.length - 1 ? "page" : undefined}>
                  {i > 0 ? (
                    <span aria-hidden {...stylex.props(styles.sep)}>
                      /
                    </span>
                  ) : null}
                  {c}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
        {subtitle ? <p {...stylex.props(styles.meta)}>{subtitle}</p> : null}
      </div>
      {actions.length || user ? (
        <div {...stylex.props(styles.actions)}>
          {actions.map((a) => (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.button, a.primary ? styles.light : styles.onDark)}>
              {a.label}
            </button>
          ))}
          {user ? <img src={user.avatar} alt={user.name} title={user.name} width={44} height={44} {...stylex.props(styles.avatar)} /> : null}
        </div>
      ) : null}
    </header>
  )
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 16,
    width: "100%",
    padding: { default: 24, [PHONE]: 16 },
    backgroundColor: "#161616",
    color: "#E6E6E6",
    fontFamily: "inherit",
  },
  text: { display: "grid", gap: 6, minWidth: 0 },
  crumbs: { display: "flex", flexWrap: "wrap", gap: 6, listStyle: "none", margin: 0, padding: 0, fontSize: 13, color: "#9A9A9A" },
  crumb: { display: "inline-flex", gap: 6 },
  sep: { color: "#4A4A4A" },
  h1: {
    margin: 0,
    fontSize: { default: 56, [PHONE]: 40 },
    fontWeight: 300,
    letterSpacing: "-0.025em",
    lineHeight: 1,
    color: "#E6E6E6",
    overflowWrap: "anywhere",
  },
  meta: { margin: 0, fontSize: 14, color: "#E6E6E6" },
  actions: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 44,
    paddingInline: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#E6E6E6",
    outlineOffset: 2,
    transitionProperty: "background-color, color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
  },
  light: { backgroundColor: { default: "#FFFFFF", ":hover": "#EFEFEF" }, color: "#161616" },
  onDark: { borderColor: "#2E2E2E", backgroundColor: { default: "rgba(22,22,22,.72)", ":hover": "#2D2D2D" }, color: "#E6E6E6" },
  avatar: { width: 44, height: 44, borderRadius: 999, objectFit: "cover", backgroundColor: "#2D2D2D" },
})
