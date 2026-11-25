"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

/** Dark top bar: workspace on the left, a glass search capsule in the middle, outline circles and a charcoal account pill on the right. */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction, nav, activeNavId, onNavigate }: TopBarProps) {
  const hasNav = Boolean(nav?.length)
  return (
    <header {...stylex.props(styles.root, hasNav && styles.rootWithNav)}>
      <span {...stylex.props(styles.workspace, hasNav && styles.areaWs)}>{workspace}</span>
      {hasNav ? (
        <nav aria-label="Main" {...stylex.props(styles.nav)}>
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
      <label {...stylex.props(styles.search, hasNav && styles.areaSearch)}>
        <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.5} aria-hidden />
        <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
      </label>
      <div {...stylex.props(styles.right, hasNav && styles.areaRight)}>
        {actions.map((a) => (
          <button key={a.id} type="button" aria-label={a.label} title={a.label} onClick={() => onAction?.(a.id)} {...stylex.props(styles.circle)}>
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.5} aria-hidden />
            {a.badge ? <span {...stylex.props(styles.badge)}>{a.badge}</span> : null}
          </button>
        ))}
        <button type="button" aria-label={`${user.name}, ${user.role}`} {...stylex.props(styles.acct)}>
          <img src={user.avatar} alt="" width={40} height={40} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.acctText)}>
            <span {...stylex.props(styles.acctName)}>{user.name}</span>
            <span {...stylex.props(styles.acctPlan)}>{user.role}</span>
          </span>
          <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={1.5} aria-hidden />
        </button>
      </div>
    </header>
  )
}

const MID = "@media (max-width: 1100px)"
const NARROW = "@media (max-width: 640px)"
const NAV_ROW = "@media (max-width: 980px)"

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    width: "100%",
    display: "grid",
    gridTemplateColumns: { default: "1fr minmax(0, 420px) 1fr", [MID]: "auto minmax(0, 1fr) auto" },
    alignItems: "center",
    gap: { default: 16, [NARROW]: 10 },
    paddingBlock: 20,
    paddingInline: { default: 28, [NARROW]: 16 },
    backgroundColor: "#0E0E10",
    color: "#F4F4F6",
    fontFamily: "inherit",
  },
  /** With sections, the glass tray takes the middle (current one the light pill) and search moves right; below 980 px the tray gets its own scrolling row. */
  rootWithNav: {
    gridTemplateColumns: { default: "auto minmax(0, 1fr) minmax(160px, 280px) auto", [NAV_ROW]: "auto minmax(0, 1fr) auto" },
    gridTemplateAreas: { default: '"ws nav search right"', [NAV_ROW]: '"ws search right" "nav nav nav"' },
    rowGap: 12,
  },
  areaWs: { gridArea: "ws" },
  areaSearch: { gridArea: "search" },
  areaRight: { gridArea: "right" },
  nav: {
    gridArea: "nav",
    justifySelf: { default: "center", [NAV_ROW]: "stretch" },
    minWidth: 0,
    maxWidth: "100%",
    overflowX: "auto",
    scrollbarWidth: "none",
    borderRadius: 999,
  },
  navList: { display: "inline-flex", gap: 4, margin: 0, padding: 4, listStyle: "none", borderRadius: 999, backgroundColor: "rgba(24,24,27,.72)" },
  li: { display: "flex" },
  navItem: {
    display: "inline-flex",
    alignItems: "center",
    height: 40,
    paddingInline: { default: 18, [MID]: 13 },
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#222226" },
    color: { default: "#A6A6B0", ":hover": "#F4F4F6" },
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#DDF247",
    outlineOffset: -2,
    transitionProperty: "background-color, color",
    transitionDuration: "160ms",
  },
  navOn: { backgroundColor: { default: "#F4F4F6", ":hover": "#F4F4F6" }, color: { default: "#141416", ":hover": "#141416" } },
  workspace: { fontSize: 20, fontWeight: 500, letterSpacing: "-0.03em", whiteSpace: "nowrap", display: { default: "inline", [NARROW]: "none" } },
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    minWidth: 0,
    height: 48,
    paddingInline: 18,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    backgroundColor: "rgba(24,24,27,.72)",
    backdropFilter: "saturate(1.6) blur(24px)",
    color: "#A6A6B0",
    ":focus-within": { borderColor: "#33333A" },
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#F4F4F6",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#A6A6B0" },
  },
  right: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10 },
  circle: {
    position: "relative",
    display: { default: "inline-grid", [NARROW]: "none" },
    placeItems: "center",
    width: 40,
    height: 40,
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#33333A",
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#222226" },
    color: "#F4F4F6",
    cursor: "pointer",
    outlineColor: "#DDF247",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(0.97)" },
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    minWidth: 18,
    height: 18,
    paddingInline: 4,
    borderRadius: 999,
    backgroundColor: "#FF6FB1",
    color: "#141416",
    fontSize: 10.5,
    fontWeight: 600,
  },
  acct: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    height: 48,
    paddingLeft: 4,
    paddingRight: 12,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#18181B", ":hover": "#222226" },
    color: "#F4F4F6",
    font: "inherit",
    cursor: "pointer",
    outlineColor: "#DDF247",
    outlineOffset: 2,
  },
  avatar: { width: 40, height: 40, borderRadius: 999, objectFit: "cover", backgroundImage: "linear-gradient(135deg, #F6C1DD, #F7E3A1)" },
  acctText: { display: { default: "grid", [MID]: "none" }, textAlign: "left", lineHeight: 1.2 },
  acctName: { fontSize: 14, fontWeight: 500, whiteSpace: "nowrap" },
  acctPlan: { fontSize: 12, color: "#A6A6B0", whiteSpace: "nowrap" },
})
