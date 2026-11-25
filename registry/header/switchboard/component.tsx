"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { HeaderProps } from "../_contract"

export function Header({ title, subtitle, breadcrumb, actions = [], searchPlaceholder, user, onAction }: HeaderProps) {
  return (
    <header {...stylex.props(styles.head)}>
      <div {...stylex.props(styles.text)}>
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb">
            <ol {...stylex.props(styles.crumbs)}>
              {breadcrumb.map((b, i) => (
                <li key={b} {...stylex.props(styles.crumb, i === breadcrumb.length - 1 && styles.crumbNow)} aria-current={i === breadcrumb.length - 1 ? "page" : undefined}>
                  {i > 0 ? <span aria-hidden {...stylex.props(styles.sep)}>/</span> : null}
                  {b}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
        {subtitle ? (
          <p {...stylex.props(styles.sub)}>
            <span aria-hidden {...stylex.props(styles.liveDot)} />
            {subtitle}
          </p>
        ) : null}
      </div>
      <div {...stylex.props(styles.controls)}>
        {searchPlaceholder ? (
          <label {...stylex.props(styles.search)}>
            <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} aria-hidden />
            <span {...stylex.props(styles.sr)}>{searchPlaceholder}</span>
            <input type="search" placeholder={searchPlaceholder} {...stylex.props(styles.input)} />
          </label>
        ) : null}
        {actions.length ? (
          <div {...stylex.props(styles.actions)}>
            {actions.map((a) => (
              <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.btn, a.primary ? styles.solid : styles.outline)}>
                {a.label}
              </button>
            ))}
          </div>
        ) : null}
        {user ? <img src={user.avatar} alt={user.name} title={user.name} width={40} height={40} {...stylex.props(styles.avatar)} /> : null}
      </div>
    </header>
  )
}

const PHONE = "@media (max-width: 600px)"

const styles = stylex.create({
  head: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 16,
    paddingBlock: 8,
    minWidth: 0,
    backgroundColor: "#141618",
    color: "#F2F4F3",
    fontFamily: "inherit",
  },
  text: { display: "grid", gap: 4, minWidth: 0 },
  crumbs: { display: "flex", flexWrap: "wrap", gap: 6, margin: 0, padding: 0, listStyle: "none", fontSize: 12, color: "#99A8A3" },
  crumb: { display: "inline-flex", gap: 6 },
  crumbNow: { color: "#F2F4F3" },
  sep: { color: "#5C6866" },
  h1: { margin: 0, fontSize: { default: 40, [PHONE]: 36 }, fontWeight: { default: 300, [PHONE]: 400 }, letterSpacing: "-0.025em", lineHeight: 1.1 },
  sub: { display: "flex", alignItems: "center", gap: 8, margin: 0, fontSize: 13, color: "#99A8A3" },
  liveDot: { width: 6, height: 6, flexShrink: 0, borderRadius: 999, backgroundColor: "#3DDC68" },
  controls: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, minWidth: 0, width: { default: "auto", [PHONE]: "100%" } },
  search: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 40,
    paddingInline: 16,
    minWidth: 0,
    flexGrow: { default: 0, [PHONE]: 1 },
    width: { default: 260, [PHONE]: "auto" },
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.08)",
    color: "#99A8A3",
    cursor: "text",
    outlineColor: "#3DDC68",
    ":focus-within": { outlineWidth: 2, outlineStyle: "solid", outlineOffset: 2 },
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#F2F4F3",
    font: "inherit",
    fontSize: 13,
    outline: "none",
    "::placeholder": { color: "#99A8A3" },
  },
  actions: { display: { default: "flex", [PHONE]: "grid" }, gridTemplateColumns: "1fr 1fr", gap: 8, width: { default: "auto", [PHONE]: "100%" }, order: { default: 0, [PHONE]: 2 } },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 40,
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#3DDC68",
    outlineOffset: 2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  outline: { backgroundColor: { default: "#2A2C2E", ":hover": "#373739" }, borderTopColor: "rgba(255,255,255,0.07)", color: "#F2F4F3", fontWeight: 400 },
  solid: { backgroundColor: { default: "#F2F4F3", ":hover": "#FFFFFF" }, color: "#14181A", fontWeight: 500 },
  avatar: { borderRadius: 999, objectFit: "cover", backgroundColor: "#2A2C2E", flexShrink: 0 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
