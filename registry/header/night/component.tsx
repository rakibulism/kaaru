"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { HeaderProps } from "../_contract"

const MOBILE = "@media (max-width: 767px)"

export function Header({ title, subtitle, breadcrumb, actions = [], searchPlaceholder, user, onAction }: HeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        {searchPlaceholder ? (
          <label {...stylex.props(styles.search)}>
            <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.5} {...stylex.props(styles.searchIcon)} />
            <span {...stylex.props(styles.srOnly)}>Search</span>
            <input type="search" placeholder={searchPlaceholder} {...stylex.props(styles.input)} />
          </label>
        ) : (
          <span />
        )}
        {user ? (
          <div {...stylex.props(styles.user)}>
            <span {...stylex.props(styles.userName)}>{user.name}</span>
            <img src={user.avatar} alt={user.name} width={36} height={36} {...stylex.props(styles.avatar)} />
          </div>
        ) : null}
      </div>

      <div {...stylex.props(styles.main)}>
        <div {...stylex.props(styles.titles)}>
          {breadcrumb?.length ? (
            <nav aria-label="Breadcrumb">
              <ol {...stylex.props(styles.crumbs)}>
                {breadcrumb.map((part, i) => {
                  const last = i === breadcrumb.length - 1
                  return (
                    <li key={`${part}-${i}`} aria-current={last ? "page" : undefined} {...stylex.props(styles.crumb)}>
                      {part}
                      {!last ? <span aria-hidden {...stylex.props(styles.sep)}>/</span> : null}
                    </li>
                  )
                })}
              </ol>
            </nav>
          ) : null}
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
    gap: { default: 32, [MOBILE]: 24 },
    padding: { default: "20px 32px 32px", [MOBILE]: "16px 16px 24px" },
    backgroundColor: "#111214",
    color: "#ececee",
    fontFamily: "inherit",
    minWidth: 0,
  },
  bar: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, minWidth: 0 },
  search: { position: "relative", display: "flex", alignItems: "center", width: { default: 340, [MOBILE]: "auto" }, flexShrink: 1, minWidth: 0 },
  searchIcon: { position: "absolute", left: 14, color: "#8d9098", pointerEvents: "none" },
  input: {
    width: "100%",
    minWidth: 0,
    height: 44,
    paddingLeft: 44,
    paddingRight: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: "#26282c", ":focus": "#9db4ff" },
    borderRadius: 14,
    backgroundColor: "#17181b",
    color: "#ececee",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#6c6f77" },
  },
  user: { display: "flex", alignItems: "center", gap: 12, flexShrink: 0 },
  userName: { display: { default: "inline", [MOBILE]: "none" }, fontSize: 14, color: "#c4c6cc" },
  avatar: { borderRadius: "50%", backgroundColor: "#e9ecf5", flexShrink: 0 },
  main: {
    display: "flex",
    flexDirection: { default: "row", [MOBILE]: "column" },
    alignItems: { default: "flex-end", [MOBILE]: "stretch" },
    justifyContent: "space-between",
    gap: 20,
  },
  titles: { display: "flex", flexDirection: "column", gap: 8, minWidth: 0 },
  crumbs: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 8, fontSize: 13, color: "#8d9098" },
  crumb: { display: "inline-flex", gap: 8 },
  sep: { color: "#4a4d55" },
  title: { margin: 0, fontSize: { default: 56, [MOBILE]: 40 }, fontWeight: 300, letterSpacing: "-0.035em", lineHeight: 1 },
  subtitle: { margin: 0, fontSize: 15, fontWeight: 300, color: "#8d9098" },
  actions: { display: "flex", gap: 10, flexShrink: 0, flexWrap: "wrap" },
  button: {
    height: 44,
    paddingInline: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#26282c",
    borderRadius: 14,
    backgroundColor: { default: "transparent", ":hover": "#1c1e24" },
    color: "#ececee",
    font: "inherit",
    fontSize: 14,
    cursor: "pointer",
    flex: { default: "none", [MOBILE]: 1 },
    outlineColor: "#9db4ff",
    outlineOffset: 2,
  },
  primary: { backgroundColor: { default: "#9db4ff", ":hover": "#b4c6ff" }, borderColor: "#9db4ff", color: "#0d1020", fontWeight: 500 },
  srOnly: { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" },
})
