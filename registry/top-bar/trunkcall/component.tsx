"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const NARROW = "@media (max-width: 640px)"
const NAV_ROW = "@media (max-width: 900px)"

/** Two floating sage pills: the workspace on the left; search, actions and the account on the right. */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction, nav, activeNavId, onNavigate }: TopBarProps) {
  const hasNav = Boolean(nav?.length)
  return (
    <header {...stylex.props(styles.bar, hasNav && styles.barWithNav)}>
      <div {...stylex.props(styles.pill, styles.left, hasNav && styles.leftWithNav)}>
        <button type="button" onClick={() => onAction?.("workspace")} {...stylex.props(styles.workspace, hasNav && styles.workspacePlain)}>
          <span {...stylex.props(styles.workspaceName)}>{workspace}</span>
          <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={1.6} aria-hidden />
        </button>
        {hasNav ? (
          <nav aria-label="Sections" {...stylex.props(styles.nav)}>
            <ul {...stylex.props(styles.navList)}>
              {nav!.map((n) => {
                const on = n.id === activeNavId
                return (
                  <li key={n.id} {...stylex.props(styles.li)}>
                    <button
                      type="button"
                      aria-current={on ? "page" : undefined}
                      onClick={() => onNavigate?.(n.id)}
                      {...stylex.props(styles.navItem, on && styles.navOn)}
                    >
                      {n.label}
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>
        ) : null}
      </div>
      <div {...stylex.props(styles.pill, styles.right)}>
        <label {...stylex.props(styles.search)}>
          <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} aria-hidden {...stylex.props(styles.searchIcon)} />
          <span {...stylex.props(styles.sr)}>{searchPlaceholder}</span>
          <input type="search" placeholder={searchPlaceholder} {...stylex.props(styles.input)} />
        </label>
        {actions.map((a) => (
          <button key={a.id} type="button" title={a.label} onClick={() => onAction?.(a.id)} {...stylex.props(styles.circle)}>
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
            <span {...stylex.props(styles.sr)}>
              {a.label}
              {a.badge ? `, ${a.badge} new` : ""}
            </span>
            {a.badge ? (
              <span aria-hidden {...stylex.props(styles.badge)}>
                {a.badge}
              </span>
            ) : null}
          </button>
        ))}
        <button type="button" title={`${user.name} · ${user.role}`} onClick={() => onAction?.("account")} {...stylex.props(styles.account)}>
          <img src={user.avatar} alt="" width={38} height={38} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.sr)}>
            {user.name}, {user.role}
          </span>
        </button>
      </div>
    </header>
  )
}

const styles = stylex.create({
  bar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    width: "100%",
    minWidth: 0,
    color: "#1E2812",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  pill: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    padding: 5,
    borderRadius: 999,
    backgroundColor: "#E7EBDE",
    minWidth: 0,
  },
  left: { flexShrink: 1 },
  right: { flexShrink: 1, marginLeft: "auto" },
  /** With tabs, the bar wraps on phones and the tab pill takes its own full-width row under the tools. */
  barWithNav: { flexWrap: { default: "nowrap", [NAV_ROW]: "wrap" }, rowGap: 8 },
  leftWithNav: { gap: 10, order: { default: 0, [NAV_ROW]: 1 }, flexBasis: { default: "auto", [NAV_ROW]: "100%" } },
  /** Next to the tabs the workspace reads as the brand slot, so only the current tab carries the cream pill. */
  workspacePlain: { flexShrink: 0, backgroundColor: { default: "transparent", ":hover": "rgba(120,128,100,0.10)" } },
  nav: { minWidth: 0, overflowX: "auto", scrollbarWidth: "none", borderRadius: 999 },
  navList: { display: "flex", gap: 2, margin: 0, padding: 0, listStyle: "none" },
  li: { display: "flex" },
  navItem: {
    display: "flex",
    alignItems: "center",
    height: 38,
    paddingInline: 14,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "rgba(120,128,100,0.10)" },
    color: { default: "#545E47", ":hover": "#1E2812" },
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#1E2812",
    outlineOffset: -2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  navOn: { backgroundColor: { default: "#F7F4EA", ":hover": "#F7F4EA" }, color: { default: "#1E2812", ":hover": "#1E2812" }, fontWeight: 500 },
  workspace: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 38,
    paddingInline: 14,
    minWidth: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#F7F4EA", ":hover": "#F7F4EA" },
    color: "#1E2812",
    font: "inherit",
    fontSize: 14,
    fontWeight: 600,
    letterSpacing: "-0.01em",
    cursor: "pointer",
    outlineColor: "#1E2812",
  },
  workspaceName: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  search: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: { default: 220, [NARROW]: 38 },
    height: 38,
    paddingInline: { default: 14, [NARROW]: 11 },
    flexShrink: 1,
    minWidth: 38,
    borderRadius: 999,
    backgroundColor: "rgba(120,128,100,0.10)",
    color: "#545E47",
    cursor: "text",
  },
  searchIcon: { flexShrink: 0 },
  input: {
    flexGrow: 1,
    minWidth: 0,
    width: { default: "auto", [NARROW]: 0 },
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#1E2812",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#545E47" },
  },
  circle: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 38,
    height: 38,
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "rgba(120,128,100,0.10)" },
    color: "#1E2812",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
    outlineColor: "#1E2812",
  },
  badge: {
    position: "absolute",
    top: 2,
    right: 1,
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    display: "inline-grid",
    placeItems: "center",
    borderRadius: 999,
    backgroundColor: "#FDC985",
    color: "#1E2812",
    fontSize: 10,
    fontWeight: 600,
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },
  account: { display: "inline-flex", flexShrink: 0, padding: 0, borderWidth: 0, borderRadius: 999, backgroundColor: "transparent", cursor: "pointer", outlineColor: "#1E2812" },
  avatar: { width: 38, height: 38, borderRadius: 999, objectFit: "cover", backgroundColor: "#DFF3A6", display: "block" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
