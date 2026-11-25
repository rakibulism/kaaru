"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { HeaderProps } from "../_contract"

/** A light large title with its subline on the left; white pills and the black primary pill with a round trail on the right. */
export function Header({ title, subtitle, breadcrumb, actions = [], searchPlaceholder, user, onAction }: HeaderProps) {
  return (
    <div {...stylex.props(styles.wrap)}>
      <div {...stylex.props(styles.text)}>
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb">
            <ol {...stylex.props(styles.crumbs)}>
              {breadcrumb.map((c, i) => (
                <li key={c} {...stylex.props(styles.crumb, i === breadcrumb.length - 1 && styles.crumbOn)} aria-current={i === breadcrumb.length - 1 ? "page" : undefined}>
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
      <div {...stylex.props(styles.controls)}>
        {searchPlaceholder ? (
          <label {...stylex.props(styles.search)}>
            <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} aria-hidden />
            <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
          </label>
        ) : null}
        {actions.map((a) =>
          a.primary ? (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.btn, styles.solid)}>
              {a.label}
              <span aria-hidden {...stylex.props(styles.trail)}>
                <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.6} />
              </span>
            </button>
          ) : (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.btn, styles.outline)}>
              {a.label}
            </button>
          ),
        )}
        {user ? <img src={user.avatar} alt={user.name} title={user.name} width={44} height={44} {...stylex.props(styles.avatar)} /> : null}
      </div>
    </div>
  )
}

const styles = stylex.create({
  wrap: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: { default: 20, "@media (max-width: 600px)": 16 },
    flexWrap: "wrap",
    width: "100%",
    padding: 16,
    backgroundColor: "#EEEEEE",
    color: "#111111",
    fontFamily: "inherit",
  },
  text: { display: "grid", gap: 6, minWidth: 0 },
  crumbs: { display: "flex", flexWrap: "wrap", gap: 6, margin: 0, padding: 0, listStyle: "none", fontSize: 13, color: "#696969" },
  crumb: { display: "inline-flex", alignItems: "center", gap: 6 },
  crumbOn: { color: "#111111", fontWeight: 600 },
  sep: { color: "#A3A3A0" },
  h1: { margin: 0, fontSize: { default: 40, "@media (max-width: 600px)": 36 }, fontWeight: { default: 400, "@media (max-width: 600px)": 600 }, letterSpacing: "-0.025em", lineHeight: 1.05 },
  meta: { margin: 0, fontSize: 14, color: "#696969" },
  controls: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: 10, minWidth: 0, maxWidth: "100%" },
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: 240,
    maxWidth: "100%",
    height: 44,
    paddingInline: 16,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#696969",
    cursor: "text",
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#111111",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#696969" },
  },
  btn: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    height: 44,
    paddingInline: 18,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: 999,
    font: "inherit",
    fontSize: 15,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineOffset: 2,
    transitionProperty: "background-color, border-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  solid: { paddingRight: 5, gap: 12, borderColor: "transparent", backgroundColor: { default: "#111111", ":hover": "#2B2B2B" }, color: "#FFFFFF" },
  outline: { borderColor: { default: "#E3E3E0", ":hover": "#A3A3A0" }, backgroundColor: "#FFFFFF", color: "#111111" },
  trail: { display: "inline-grid", placeItems: "center", width: 34, height: 34, borderRadius: 999, backgroundColor: "#FFFFFF", color: "#111111" },
  avatar: { boxSizing: "border-box", width: 44, height: 44, flexShrink: 0, borderRadius: 999, objectFit: "cover", backgroundColor: "#DCFF44", borderWidth: 2, borderStyle: "solid", borderColor: "#FFFFFF" },
})
