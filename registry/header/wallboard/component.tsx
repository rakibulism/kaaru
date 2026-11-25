"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { HeaderProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

export function Header({ title, subtitle, breadcrumb, actions = [], searchPlaceholder, user, onAction }: HeaderProps) {
  return (
    <div {...stylex.props(styles.wrap)}>
      <div {...stylex.props(styles.title)}>
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb">
            <ol {...stylex.props(styles.crumbs)}>
              {breadcrumb.map((c, i) => (
                <li key={c} {...stylex.props(styles.crumb)} aria-current={i === breadcrumb.length - 1 ? "page" : undefined}>
                  {i > 0 ? <HugeiconsIcon icon={ArrowRight01Icon} size={13} strokeWidth={1.6} aria-hidden /> : null}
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
            <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} aria-hidden {...stylex.props(styles.searchIcon)} />
            <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
          </label>
        ) : null}
        {actions.map((a) => (
          <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.btn, a.primary ? styles.solid : styles.outline)}>
            {a.label}
          </button>
        ))}
        {user ? <img src={user.avatar} alt={user.name} width={44} height={44} {...stylex.props(styles.avatar)} /> : null}
      </div>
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
    paddingTop: { default: 6, [PHONE]: 0 },
    color: "#1B1A1D",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
    minWidth: 0,
  },
  title: { display: "grid", gap: 4, minWidth: 0 },
  crumbs: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", listStyle: "none", margin: 0, padding: 0, fontSize: 13, color: "#6B6B70" },
  crumb: { display: "inline-flex", alignItems: "center", gap: 6 },
  h1: {
    margin: 0,
    fontSize: { default: 44, [PHONE]: 34 },
    fontWeight: { default: 300, [PHONE]: 500 },
    letterSpacing: { default: "-0.035em", [PHONE]: "-0.025em" },
    lineHeight: 1.05,
  },
  meta: { margin: 0, fontSize: { default: 14, [PHONE]: 15 }, color: "#6B6B70" },
  controls: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", maxWidth: "100%" },
  search: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: { default: 260, [PHONE]: "100%" },
    height: 44,
    paddingInline: 16,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#6B6B70",
    cursor: "text",
  },
  searchIcon: { flexShrink: 0 },
  input: {
    flexGrow: 1,
    minWidth: 0,
    borderWidth: 0,
    padding: 0,
    backgroundColor: "transparent",
    color: "#1B1A1D",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#6B6B70" },
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 44,
    paddingInline: 18,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#FF6A00",
    outlineOffset: 3,
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  solid: { backgroundColor: { default: "#1B1A1D", ":hover": "#38373B" }, color: "#FFFFFF" },
  outline: { borderColor: "#E4E4E6", backgroundColor: { default: "#FFFFFF", ":hover": "#F2F2F3" }, color: "#1B1A1D" },
  avatar: { width: 44, height: 44, borderRadius: 999, objectFit: "cover", backgroundColor: "#FF6A00", flexShrink: 0 },
})
