"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { HeaderProps } from "../_contract"

const MOBILE = "@media (max-width: 767px)"

export function Header({ title, subtitle, breadcrumb, actions = [], searchPlaceholder, user, onAction }: HeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb" {...stylex.props(styles.crumbNav)}>
            <ol {...stylex.props(styles.crumbs)}>
              {breadcrumb.map((part, i) => {
                const last = i === breadcrumb.length - 1
                return (
                  <li key={`${part}-${i}`} {...stylex.props(styles.crumb, last && styles.crumbLast)} aria-current={last ? "page" : undefined}>
                    {part}
                    {!last ? <HugeiconsIcon icon={ArrowRight01Icon} size={12} strokeWidth={1.8} {...stylex.props(styles.sep)} /> : null}
                  </li>
                )
              })}
            </ol>
          </nav>
        ) : (
          <span />
        )}
        <div {...stylex.props(styles.tools)}>
          {searchPlaceholder ? (
            <label {...stylex.props(styles.search)}>
              <HugeiconsIcon icon={Search01Icon} size={15} strokeWidth={1.7} {...stylex.props(styles.searchIcon)} />
              <span {...stylex.props(styles.srOnly)}>Search</span>
              <input type="search" placeholder={searchPlaceholder} {...stylex.props(styles.input)} />
            </label>
          ) : null}
          {user ? <img src={user.avatar} alt={user.name} width={28} height={28} {...stylex.props(styles.avatar)} /> : null}
        </div>
      </div>

      <div {...stylex.props(styles.main)}>
        <div {...stylex.props(styles.titles)}>
          <h1 {...stylex.props(styles.title)}>{title}</h1>
          {subtitle ? <p {...stylex.props(styles.subtitle)}>{subtitle}</p> : null}
        </div>
        {actions.length ? (
          <div {...stylex.props(styles.actions)}>
            {actions.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => onAction?.(a.id)}
                {...stylex.props(styles.button, a.primary && styles.primary)}
              >
                {a.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </header>
  )
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    padding: { default: "12px 24px 20px", [MOBILE]: "12px 16px 16px" },
    backgroundColor: "#fbfaf7",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#e7e3dc",
    color: "#1b1a18",
    fontFamily: "inherit",
    minWidth: 0,
  },
  bar: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minWidth: 0 },
  crumbNav: { minWidth: 0 },
  crumbs: { listStyle: "none", margin: 0, padding: 0, display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#8a857d", minWidth: 0 },
  crumb: { display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" },
  crumbLast: { color: "#1b1a18" },
  sep: { color: "#b5b0a7" },
  tools: { display: "flex", alignItems: "center", gap: 10, minWidth: 0 },
  search: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    width: { default: 260, [MOBILE]: "auto" },
    minWidth: 0,
    flexShrink: 1,
  },
  searchIcon: { position: "absolute", left: 9, color: "#8a857d", pointerEvents: "none" },
  input: {
    width: "100%",
    minWidth: 0,
    height: 30,
    paddingLeft: 30,
    paddingRight: 10,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: "#e7e3dc", ":focus": "#1b1a18" },
    borderRadius: 6,
    backgroundColor: "#ffffff",
    color: "#1b1a18",
    font: "inherit",
    fontSize: 12,
    outline: "none",
    "::placeholder": { color: "#a39e96" },
  },
  avatar: { borderRadius: "50%", backgroundColor: "#ece8e1", flexShrink: 0 },
  main: {
    display: "flex",
    flexDirection: { default: "row", [MOBILE]: "column" },
    alignItems: { default: "flex-end", [MOBILE]: "stretch" },
    justifyContent: "space-between",
    gap: 16,
  },
  titles: { display: "flex", flexDirection: "column", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: { default: 26, [MOBILE]: 22 }, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.15 },
  subtitle: { margin: 0, fontSize: 13, color: "#8a857d" },
  actions: { display: "flex", gap: 8, flexShrink: 0, flexWrap: "wrap" },
  button: {
    height: 32,
    paddingInline: 12,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#e7e3dc",
    borderRadius: 6,
    backgroundColor: { default: "#ffffff", ":hover": "#f3f0ea" },
    color: "#1b1a18",
    font: "inherit",
    fontSize: 12,
    fontWeight: 500,
    cursor: "pointer",
    flex: { default: "none", [MOBILE]: 1 },
    outlineOffset: 2,
  },
  primary: { backgroundColor: { default: "#1b1a18", ":hover": "#33312d" }, borderColor: "#1b1a18", color: "#ffffff" },
  srOnly: { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" },
})
