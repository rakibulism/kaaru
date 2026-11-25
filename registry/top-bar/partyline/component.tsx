"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const MID = "@media (max-width: 1199px)"
const PHONE = "@media (max-width: 640px)"
const NAV_ROW = "@media (max-width: 1024px)"

/** Frosted pill nav on near-black: the workspace on a white tile, a search pill, square-round action buttons, then you. */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction, nav, activeNavId, onNavigate }: TopBarProps) {
  const hasNav = Boolean(nav?.length)
  return (
    <header {...stylex.props(styles.bar, hasNav && styles.barWithNav)}>
      <span {...stylex.props(styles.logo)}>
        <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden {...stylex.props(styles.mark)}>
          <rect width="24" height="24" rx="7" fill="#FFFFFF" />
          <path d="M5 10.75h14a1.25 1.25 0 0 1 0 2.5H5a1.25 1.25 0 0 1 0-2.5Z" fill="#111013" />
          <path d="M2.75 12a2.75 2.75 0 1 0 5.5 0a2.75 2.75 0 1 0-5.5 0Z" fill="#111013" />
          <path d="M15.75 12a2.75 2.75 0 1 0 5.5 0a2.75 2.75 0 1 0-5.5 0Z" fill="#111013" />
          <path d="M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0Z" fill="#34953A" />
        </svg>
        <span {...stylex.props(styles.word)}>{workspace}</span>
      </span>
      {hasNav ? (
        <nav aria-label="Main" {...stylex.props(styles.pills)}>
          <ul {...stylex.props(styles.pillList)}>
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
      <div {...stylex.props(styles.nav)}>
        <label {...stylex.props(styles.search, hasNav && styles.searchBesideNav)}>
          <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.6} aria-hidden />
          <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
        </label>
        {actions.map((a) => (
          <button
            key={a.id}
            type="button"
            title={a.label}
            aria-label={a.badge ? `${a.label}, ${a.badge} new` : a.label}
            onClick={() => onAction?.(a.id)}
            {...stylex.props(styles.round)}
          >
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
            {a.badge ? (
              <span aria-hidden {...stylex.props(styles.badge)}>
                {a.badge}
              </span>
            ) : null}
          </button>
        ))}
      </div>
      <span {...stylex.props(styles.profile)} title={`${user.name} · ${user.role}`}>
        <img src={user.avatar} alt="" width={36} height={36} {...stylex.props(styles.avatar)} />
        <span {...stylex.props(styles.profileText)}>
          <span {...stylex.props(styles.profileName)}>{user.name}</span>
          <span {...stylex.props(styles.profileRole)}>{user.role}</span>
        </span>
      </span>
    </header>
  )
}

const styles = stylex.create({
  bar: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: { default: 20, [PHONE]: 10 },
    width: "100%",
    paddingInline: { default: 32, [PHONE]: 16 },
    paddingBlock: { default: 24, [PHONE]: 16 },
    backgroundColor: "#0B0A0D",
    color: "#F5F4F2",
    fontFamily: "inherit",
  },
  logo: { display: "inline-flex", alignItems: "center", gap: 10, minWidth: 0, flexShrink: 1 },
  mark: { flexShrink: 0 },
  word: { fontSize: 17, fontWeight: 500, letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  /** With sections, the frosted pills sit after the logo (current one white); below 1024 px they take their own scrolling row. */
  barWithNav: {
    display: { default: "flex", [NAV_ROW]: "grid" },
    gridTemplateColumns: "minmax(0, 1fr) auto auto",
    rowGap: 12,
  },
  /** A narrower search when the pills share the row, so the workspace name keeps its room. */
  searchBesideNav: { width: { default: 220, [MID]: 180, [PHONE]: 44 } },
  pills: {
    gridColumn: { default: "auto", [NAV_ROW]: "1 / -1" },
    gridRow: { default: "auto", [NAV_ROW]: "2" },
    flexShrink: 1,
    minWidth: 0,
    overflowX: "auto",
    scrollbarWidth: "none",
    padding: 4,
    margin: -4,
  },
  pillList: { display: "flex", alignItems: "center", gap: 6, margin: 0, padding: 0, listStyle: "none" },
  li: { display: "flex" },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    height: 44,
    paddingInline: { default: 18, [MID]: 14 },
    borderWidth: 0,
    borderRadius: 14,
    backgroundColor: { default: "rgba(255,255,255,.12)", ":hover": "rgba(255,255,255,.2)" },
    color: "rgba(245,244,242,.82)",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  pillOn: { backgroundColor: { default: "#FFFFFF", ":hover": "#FFFFFF" }, color: "#111013", fontWeight: 500 },
  nav: { display: "flex", alignItems: "center", gap: 6, flexGrow: 1, justifyContent: "flex-end", minWidth: 0 },
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 44,
    width: { default: 300, [MID]: 220, [PHONE]: 44 },
    minWidth: 44,
    flexShrink: 1,
    paddingInline: { default: 14, [PHONE]: 13 },
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,.12)",
    color: "rgba(245,244,242,.82)",
    outline: { default: "none", ":focus-within": "2px solid #6ECC64" },
    outlineOffset: 2,
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    width: { default: "auto", [PHONE]: 0 },
    padding: 0,
    borderWidth: 0,
    outline: "none",
    backgroundColor: "transparent",
    color: "#F5F4F2",
    font: "inherit",
    fontSize: 14,
    "::placeholder": { color: "rgba(245,244,242,.82)" },
  },
  round: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 44,
    height: 44,
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 14,
    backgroundColor: { default: "rgba(255,255,255,.12)", ":hover": "rgba(255,255,255,.2)" },
    color: "rgba(245,244,242,.82)",
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  badge: {
    position: "absolute",
    top: -5,
    right: -5,
    minWidth: 20,
    height: 20,
    paddingInline: 6,
    boxSizing: "border-box",
    borderRadius: 999,
    backgroundColor: "#6ECC64",
    color: "#0B0A0D",
    fontSize: 11,
    fontWeight: 600,
    lineHeight: "20px",
    textAlign: "center",
  },
  profile: { display: "flex", alignItems: "center", gap: 10, flexShrink: 0 },
  avatar: { width: 36, height: 36, borderRadius: 999, objectFit: "cover", backgroundColor: "#3A383D" },
  profileText: { display: { default: "grid", [MID]: "none" } },
  profileName: { fontSize: 14, fontWeight: 500, whiteSpace: "nowrap" },
  profileRole: { fontSize: 12, color: "rgba(245,244,242,.82)" },
})
