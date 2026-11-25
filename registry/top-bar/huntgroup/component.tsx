"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

/** A ring cut into four segments, one per phone in the group; the one that picks up is solid. */
const MARK: [string, number][] = [
  ["M12.87 2.04A10 10 0 0 1 21.96 11.13L16.48 11.61A4.5 4.5 0 0 0 12.39 7.52z", 0.3],
  ["M21.96 12.87A10 10 0 0 1 12.87 21.96L12.39 16.48A4.5 4.5 0 0 0 16.48 12.39z", 1],
  ["M11.13 21.96A10 10 0 0 1 2.04 12.87L7.52 12.39A4.5 4.5 0 0 0 11.61 16.48z", 0.3],
  ["M2.04 11.13A10 10 0 0 1 11.13 2.04L11.61 7.52A4.5 4.5 0 0 0 7.52 11.61z", 0.3],
]

const NARROW = "@media (max-width: 1100px)"
const SMALL = "@media (max-width: 639px)"
const NAV_ROW = "@media (max-width: 980px)"

/** Logo and workspace left, a frosted pill search in the middle, white round tools with lime counts and the account right. */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction, nav, activeNavId, onNavigate }: TopBarProps) {
  const hasNav = Boolean(nav?.length)
  return (
    <header {...stylex.props(styles.bar, hasNav && styles.barWithNav)}>
      <div {...stylex.props(styles.left, hasNav && styles.areaLeft)}>
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" {...stylex.props(styles.mark)}>
          {MARK.map(([d, opacity]) => (
            <path key={d} d={d} fill="currentColor" opacity={opacity} />
          ))}
        </svg>
        <span {...stylex.props(styles.word)}>{workspace}</span>
      </div>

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
                    {...stylex.props(styles.item, on && styles.itemOn)}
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
        <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.6} aria-hidden="true" {...stylex.props(styles.searchIcon)} />
        <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
      </label>

      <div {...stylex.props(styles.right, hasNav && styles.areaRight)}>
        {actions.map((a) => (
          <button
            key={a.id}
            type="button"
            title={a.label}
            aria-label={a.badge ? `${a.label}, ${a.badge} items` : a.label}
            onClick={() => onAction?.(a.id)}
            {...stylex.props(styles.tool)}
          >
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden="true" />
            {a.badge ? (
              <span aria-hidden="true" {...stylex.props(styles.count)}>
                {a.badge > 99 ? "99+" : a.badge}
              </span>
            ) : null}
          </button>
        ))}
        <span {...stylex.props(styles.me)}>
          <img src={user.avatar} alt="" width={40} height={40} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.meText)}>
            <span {...stylex.props(styles.meName)}>{user.name}</span>
            <span {...stylex.props(styles.meRole)}>{user.role}</span>
          </span>
        </span>
      </div>
    </header>
  )
}

const styles = stylex.create({
  bar: {
    display: "grid",
    gridTemplateColumns: { default: "1fr minmax(0, 460px) 1fr", [SMALL]: "auto minmax(0, 1fr) auto" },
    alignItems: "center",
    gap: { default: 16, [SMALL]: 8 },
    paddingInline: { default: 28, [SMALL]: 16 },
    paddingBlock: 18,
    backgroundColor: "#EDEEEF",
    color: "#151515",
    fontFamily: "inherit",
    minWidth: 0,
  },
  /** With sections, the black-pill nav bar takes the middle and search moves right; below 980 px the nav gets its own scrolling row. */
  barWithNav: {
    gridTemplateColumns: { default: "auto minmax(0, 1fr) minmax(160px, 240px) auto", [NAV_ROW]: "auto minmax(0, 1fr) auto" },
    gridTemplateAreas: { default: '"left nav search right"', [NAV_ROW]: '"left search right" "nav nav nav"' },
    rowGap: 12,
  },
  areaLeft: { gridArea: "left" },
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
  navList: {
    display: "inline-flex",
    gap: 2,
    margin: 0,
    padding: 5,
    listStyle: "none",
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E1E2E4",
    backgroundColor: "rgba(255,255,255,.66)",
    backdropFilter: "blur(14px)",
  },
  li: { display: "flex" },
  item: {
    display: "inline-flex",
    alignItems: "center",
    minHeight: 40,
    paddingInline: { default: 16, [NARROW]: 12 },
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#F3F3F4" },
    color: { default: "#5F6267", ":hover": "#151515" },
    font: "inherit",
    fontSize: 14,
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: -2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  itemOn: { backgroundColor: { default: "#151515", ":hover": "#151515" }, color: { default: "#FFFFFF", ":hover": "#FFFFFF" } },
  left: { display: "flex", alignItems: "center", gap: 9, minWidth: 0, minHeight: 44 },
  mark: { flexShrink: 0 },
  word: {
    display: { default: "inline", [SMALL]: "none" },
    fontSize: 22,
    fontWeight: 500,
    letterSpacing: "-0.035em",
    lineHeight: 1,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  search: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    minWidth: 0,
    height: 50,
    paddingInline: 18,
    boxSizing: "border-box",
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E1E2E4",
    backgroundColor: "rgba(255,255,255,.66)",
    backdropFilter: "blur(14px)",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-within": "solid" },
    outlineWidth: 2,
  },
  searchIcon: { flexShrink: 0, color: "#5F6267" },
  input: {
    flex: 1,
    minWidth: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#151515",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    outline: "none",
    "::placeholder": { color: "#5F6267" },
  },
  right: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6 },
  tool: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    width: 44,
    height: 44,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F3F3F4" },
    color: "#151515",
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.94)" },
    transitionProperty: "transform, background-color",
    transitionDuration: "140ms",
  },
  count: {
    position: "absolute",
    top: 2,
    right: 0,
    minWidth: 18,
    height: 18,
    paddingInline: 5,
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    borderRadius: 999,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#EDEEEF",
    backgroundColor: "#EDF25C",
    color: "#151515",
    fontSize: 10,
    fontWeight: 700,
  },
  me: { display: "inline-flex", alignItems: "center", gap: 10, marginLeft: { default: 6, [SMALL]: 2 } },
  avatar: { display: "block", flexShrink: 0, borderRadius: 999, objectFit: "cover", backgroundColor: "#F3F3F4" },
  meText: { display: { default: "grid", [NARROW]: "none" }, lineHeight: 1.2 },
  meName: { fontSize: 14, fontWeight: 600, whiteSpace: "nowrap" },
  meRole: { fontSize: 12, color: "#5F6267", whiteSpace: "nowrap" },
})
