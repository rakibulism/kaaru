"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { HeaderProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * A big, light title straight on the canvas with the account line under it. The primary action
 * is the one off-hook red pill; others are white pills beside it.
 */
export function Header({ title, subtitle, breadcrumb, actions = [], user, onAction }: HeaderProps) {
  return (
    <div {...stylex.props(styles.wrap)}>
      <div {...stylex.props(styles.title)}>
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb">
            <ol {...stylex.props(styles.crumbs)}>
              {breadcrumb.map((c, i) => (
                <li key={`${c}-${i}`} aria-current={i === breadcrumb.length - 1 ? "page" : undefined} {...stylex.props(styles.crumb)}>
                  {i > 0 ? <span aria-hidden {...stylex.props(styles.sep)}>/</span> : null}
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
            <button
              key={a.id}
              type="button"
              onClick={() => onAction?.(a.id)}
              {...stylex.props(styles.btn, a.primary ? styles.primary : styles.outline)}
            >
              {a.primary ? <HugeiconsIcon icon={Add01Icon} size={17} strokeWidth={1.6} aria-hidden /> : null}
              {a.label}
            </button>
          ))}
          {user ? <img src={user.avatar} alt={user.name} width={48} height={48} {...stylex.props(styles.avatar)} /> : null}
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
    gap: 16,
    flexWrap: "wrap",
    minWidth: 0,
    color: "#141312",
    fontFamily: "inherit",
  },
  title: { display: "grid", gap: 10, minWidth: 0 },
  crumbs: { display: "flex", flexWrap: "wrap", gap: 6, margin: 0, padding: 0, listStyle: "none", fontSize: 13, color: "#5F5D57" },
  crumb: { display: "inline-flex", gap: 6 },
  sep: { color: "#A09D95" },
  h1: {
    margin: 0,
    fontSize: { default: 60, [PHONE]: 40 },
    fontWeight: 300,
    letterSpacing: { default: "-0.035em", [PHONE]: "-0.03em" },
    lineHeight: 1,
    overflowWrap: "anywhere",
  },
  meta: { margin: 0, fontSize: 14, color: "#5F5D57" },
  actions: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", width: { default: "auto", [PHONE]: "100%" } },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 48,
    paddingInline: 22,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 15,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    flexGrow: { default: 0, [PHONE]: 1 },
    transitionProperty: "background-color, color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
    outlineColor: "#141312",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  primary: { backgroundColor: { default: "#D4331F", ":hover": "#B92B19" }, color: "#FFFFFF" },
  outline: { backgroundColor: { default: "#FFFFFF", ":hover": "#EDECE7" }, color: "#141312" },
  avatar: { width: 48, height: 48, borderRadius: 999, objectFit: "cover", backgroundColor: "#E1DFD8", flexShrink: 0 },
})
