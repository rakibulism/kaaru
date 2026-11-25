"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { HeaderProps } from "../_contract"

/** A huge light title with a soft one-line greeting under it, then a row of translucent action pills. */
export function Header({ title, subtitle, breadcrumb, actions = [], searchPlaceholder, user, onAction }: HeaderProps) {
  const hasTools = Boolean(searchPlaceholder || user)
  return (
    <header {...stylex.props(styles.root)}>
      {breadcrumb?.length || hasTools ? (
        <div {...stylex.props(styles.top)}>
          {breadcrumb?.length ? (
            <nav aria-label="Breadcrumb">
              <ol {...stylex.props(styles.crumbs)}>
                {breadcrumb.map((c, i) => (
                  <li key={c + i} {...stylex.props(styles.crumb, i === breadcrumb.length - 1 && styles.crumbHere)}>
                    {i > 0 ? (
                      <span aria-hidden="true" {...stylex.props(styles.sep)}>
                        /
                      </span>
                    ) : null}
                    <span aria-current={i === breadcrumb.length - 1 ? "page" : undefined}>{c}</span>
                  </li>
                ))}
              </ol>
            </nav>
          ) : (
            <span />
          )}
          {hasTools ? (
            <div {...stylex.props(styles.tools)}>
              {searchPlaceholder ? (
                <label {...stylex.props(styles.search)}>
                  <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.6} aria-hidden="true" />
                  <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
                </label>
              ) : null}
              {user ? <img src={user.avatar} alt={user.name} title={user.name} width={40} height={40} {...stylex.props(styles.avatar)} /> : null}
            </div>
          ) : null}
        </div>
      ) : null}

      <div {...stylex.props(styles.titleBlock)}>
        <h1 {...stylex.props(styles.title)}>{title}</h1>
        {subtitle ? <p {...stylex.props(styles.subtitle)}>{subtitle}</p> : null}
      </div>

      {actions.length ? (
        <div {...stylex.props(styles.actions)}>
          {actions.map((a) => (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.pill, a.primary && styles.pillSolid)}>
              <HugeiconsIcon icon={Add01Icon} size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>{a.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </header>
  )
}

const styles = stylex.create({
  root: {
    display: "grid",
    gap: 22,
    paddingBlock: 24,
    paddingInline: { default: 32, "@media (max-width: 639px)": 16 },
    backgroundColor: "#dadce0",
    color: "#0f1114",
    fontFamily: "inherit",
    minWidth: 0,
  },
  top: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, minWidth: 0 },
  crumbs: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 6, fontSize: 15, color: "#5d6168" },
  crumb: { display: "inline-flex", gap: 6 },
  crumbHere: { color: "#0f1114" },
  sep: { color: "#a9adb3" },
  tools: { display: "flex", alignItems: "center", gap: 8, minWidth: 0 },
  search: {
    display: { default: "flex", "@media (max-width: 639px)": "none" },
    alignItems: "center",
    gap: 8,
    width: 300,
    maxWidth: "100%",
    height: 40,
    paddingInline: 14,
    boxSizing: "border-box",
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.75)",
    backgroundColor: { default: "rgba(255,255,255,.42)", ":hover": "rgba(255,255,255,.72)", ":focus-within": "rgba(255,255,255,.72)" },
    backdropFilter: "blur(14px)",
    outlineColor: "#0f1114",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-within": "solid" },
    outlineWidth: 2,
  },
  input: {
    flex: 1,
    minWidth: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#0f1114",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#5d6168" },
  },
  avatar: { display: "block", flexShrink: 0, borderRadius: "50%", objectFit: "cover", backgroundColor: "#eef0f1" },
  titleBlock: { display: "grid", gap: 10, paddingTop: 4, minWidth: 0 },
  title: {
    margin: 0,
    fontSize: "clamp(44px, 5.4vw, 80px)",
    fontWeight: 400,
    letterSpacing: "-0.035em",
    lineHeight: 1,
    color: "#0f1114",
    overflowWrap: "anywhere",
  },
  subtitle: { margin: 0, fontSize: 17, fontWeight: 300, lineHeight: 1.4, color: "#5d6168", maxWidth: "62ch" },
  actions: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 40,
    paddingInline: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.75)",
    whiteSpace: "nowrap",
    font: "inherit",
    fontSize: 14,
    fontWeight: 400,
    color: "#0f1114",
    cursor: "pointer",
    backgroundColor: { default: "rgba(255,255,255,.42)", ":hover": "rgba(255,255,255,.72)" },
    backdropFilter: "blur(14px)",
    outlineColor: "#0f1114",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transitionProperty: "background-color",
    transitionDuration: "160ms",
  },
  pillSolid: { backgroundColor: { default: "#ffffff", ":hover": "#ffffff" }, borderColor: "#ffffff" },
})
