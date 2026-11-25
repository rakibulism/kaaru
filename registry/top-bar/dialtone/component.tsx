"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const NARROW = "@media (max-width: 639px)"
const NAV_ROW = "@media (max-width: 980px)"

/** Logo and workspace on the left, a translucent search pill in the middle, round glass tools on the right. */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction, nav, activeNavId, onNavigate }: TopBarProps) {
  const hasNav = Boolean(nav?.length)
  return (
    <header {...stylex.props(styles.bar, hasNav && styles.barWithNav)}>
      <button type="button" {...stylex.props(styles.workspace)} aria-label={`Workspace: ${workspace}. Switch workspace`}>
        <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" {...stylex.props(styles.mark)}>
          <path
            d="M2 13h6.5l2-5 3.2 10 2.3-7 1.4 2H24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span {...stylex.props(styles.workspaceName)}>{workspace}</span>
        <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={1.6} aria-hidden="true" {...stylex.props(styles.chevron)} />
      </button>

      {hasNav ? (
        <nav aria-label="Modules" {...stylex.props(styles.nav)}>
          <ul {...stylex.props(styles.navList)}>
            {nav!.map((n) => {
              const on = n.id === activeNavId
              return (
                <li key={n.id} {...stylex.props(styles.li)}>
                  <button
                    type="button"
                    aria-current={on ? "page" : undefined}
                    onClick={() => onNavigate?.(n.id)}
                    {...stylex.props(styles.pill, on && styles.pillOn)}
                  >
                    {n.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      ) : null}

      <label {...stylex.props(styles.search)}>
        <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.6} aria-hidden="true" {...stylex.props(styles.searchIcon)} />
        <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
      </label>

      <div {...stylex.props(styles.tools)}>
        {actions.map((a) => (
          <span key={a.id} {...stylex.props(styles.slot)}>
            <button
              type="button"
              aria-label={a.badge ? `${a.label}, ${a.badge} new` : a.label}
              title={a.label}
              onClick={() => onAction?.(a.id)}
              {...stylex.props(styles.round)}
            >
              <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden="true" />
            </button>
            {a.badge ? (
              <span aria-hidden="true" {...stylex.props(styles.badge)}>
                {a.badge > 99 ? "99+" : a.badge}
              </span>
            ) : null}
          </span>
        ))}
        <img src={user.avatar} alt={user.name} title={`${user.name}, ${user.role}`} width={40} height={40} {...stylex.props(styles.avatar)} />
      </div>
    </header>
  )
}

const styles = stylex.create({
  bar: {
    display: "grid",
    gridTemplateColumns: "auto minmax(0, 1fr) auto",
    alignItems: "center",
    gap: { default: 24, [NARROW]: 10 },
    paddingBlock: 20,
    paddingInline: { default: 32, [NARROW]: 16 },
    backgroundColor: "#dadce0",
    color: "#0f1114",
    fontFamily: "inherit",
    minWidth: 0,
  },
  workspace: {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    minWidth: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#0f1114",
    font: "inherit",
    cursor: "pointer",
    borderRadius: 999,
    outlineColor: "#0f1114",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
  },
  /** With modules, the module pills sit between the workspace and search; below 980 px they take their own scrolling row. */
  barWithNav: {
    gridTemplateColumns: { default: "auto auto minmax(0, 1fr) auto", [NAV_ROW]: "auto minmax(0, 1fr) auto" },
    rowGap: 12,
  },
  nav: {
    gridColumn: { default: "auto", [NAV_ROW]: "1 / -1" },
    gridRow: { default: "auto", [NAV_ROW]: "2" },
    minWidth: 0,
    overflowX: "auto",
    scrollbarWidth: "none",
    padding: 4,
    margin: -4,
  },
  navList: { display: "flex", gap: 8, margin: 0, padding: 0, listStyle: "none" },
  li: { display: "flex" },
  /** The module menu's translucent pill, edged with a 1px light line. */
  pill: {
    display: "inline-flex",
    alignItems: "center",
    height: 40,
    paddingInline: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.75)",
    borderRadius: 999,
    backgroundColor: { default: "rgba(255,255,255,.42)", ":hover": "rgba(255,255,255,.72)" },
    backdropFilter: "blur(14px)",
    color: "#0f1114",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#0f1114",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transitionProperty: "background-color",
    transitionDuration: "160ms",
  },
  pillOn: { borderColor: "#0f1114", backgroundColor: { default: "#0f1114", ":hover": "#0f1114" }, color: "#ffffff" },
  mark: { flexShrink: 0 },
  workspaceName: {
    display: { default: "inline", [NARROW]: "none" },
    fontSize: 19,
    fontWeight: 400,
    letterSpacing: "-0.01em",
    whiteSpace: "nowrap",
  },
  chevron: { display: { default: "inline", [NARROW]: "none" }, color: "#5d6168" },
  search: {
    justifySelf: "center",
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: "100%",
    maxWidth: 420,
    minWidth: 0,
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
    transitionProperty: "background-color",
    transitionDuration: "160ms",
  },
  searchIcon: { flexShrink: 0, color: "#0f1114" },
  input: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#0f1114",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#5d6168" },
  },
  tools: { display: "flex", alignItems: "center", gap: 8 },
  slot: { position: "relative", display: "inline-grid" },
  round: {
    display: "grid",
    placeItems: "center",
    width: 40,
    height: 40,
    padding: 0,
    borderRadius: "50%",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.75)",
    backgroundColor: { default: "rgba(255,255,255,.42)", ":hover": "rgba(255,255,255,.72)" },
    backdropFilter: "blur(14px)",
    color: "#0f1114",
    cursor: "pointer",
    transform: { default: null, ":active": "scale(.96)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    outlineColor: "#0f1114",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
  },
  badge: {
    position: "absolute",
    top: -3,
    right: -4,
    minWidth: 18,
    height: 18,
    paddingInline: 5,
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    borderRadius: 999,
    backgroundColor: "#0f1114",
    color: "#ffffff",
    fontSize: 10,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
    pointerEvents: "none",
  },
  avatar: { display: "block", flexShrink: 0, borderRadius: "50%", objectFit: "cover", backgroundColor: "#eef0f1" },
})
