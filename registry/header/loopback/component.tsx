"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { HeaderProps } from "../_contract"

const NARROW = "@media (max-width: 860px)"

export function Header({ title, subtitle, breadcrumb, actions = [], searchPlaceholder, user, onAction }: HeaderProps) {
  return (
    <div {...stylex.props(styles.wrap)}>
      <div {...stylex.props(styles.title)}>
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb">
            <ol {...stylex.props(styles.crumbs)}>
              {breadcrumb.map((c, i) => (
                <li key={`${c}-${i}`} {...stylex.props(styles.crumb)}>
                  {i > 0 ? <span aria-hidden>·</span> : null}
                  <span aria-current={i === breadcrumb.length - 1 ? "page" : undefined}>{c}</span>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
        {subtitle ? <p {...stylex.props(styles.meta)}>{subtitle}</p> : null}
      </div>

      <div {...stylex.props(styles.actions)}>
        {searchPlaceholder ? (
          <label {...stylex.props(styles.search)}>
            <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} aria-hidden {...stylex.props(styles.searchIcon)} />
            <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
          </label>
        ) : null}
        {actions.map((a) => (
          <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.button, a.primary && styles.primary)}>
            {a.primary ? <HugeiconsIcon icon={Add01Icon} size={17} strokeWidth={1.6} aria-hidden /> : null}
            {a.label}
          </button>
        ))}
        {user ? <img src={user.avatar} alt={user.name} width={40} height={40} {...stylex.props(styles.avatar)} /> : null}
      </div>
    </div>
  )
}

const styles = stylex.create({
  wrap: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    columnGap: 24,
    rowGap: 20,
    flexWrap: "wrap",
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  title: { display: "grid", gap: 4, minWidth: 0 },
  crumbs: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 6, fontSize: 13, fontWeight: 300 },
  crumb: { display: "inline-flex", gap: 6 },
  h1: {
    margin: 0,
    marginBlock: 6,
    fontSize: { default: 64, [NARROW]: 44 },
    fontWeight: 400,
    letterSpacing: "-0.035em",
    lineHeight: 1,
    overflowWrap: "anywhere",
  },
  meta: { margin: 0, fontSize: 13, fontWeight: 300 },
  actions: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", minWidth: 0, maxWidth: "100%" },
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: 240,
    maxWidth: "100%",
    height: 40,
    paddingInline: 14,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    cursor: "text",
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#0A0A0A",
    font: "inherit",
    fontSize: 14,
    fontWeight: 300,
    outline: "none",
    "::placeholder": { color: "#5A5A5A" },
  },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 40,
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F1F1F1" },
    color: "#0A0A0A",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
  },
  primary: { backgroundColor: { default: "#0A0A0A", ":hover": "#2A2A2A" }, color: "#FFFFFF" },
  avatar: { width: 40, height: 40, borderRadius: 999, objectFit: "cover", backgroundColor: "#0A0A0A", flexShrink: 0 },
  searchIcon: { flexShrink: 0 },
})
