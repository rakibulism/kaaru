"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const NARROW = "@media (max-width: 640px)"

/**
 * The strip over a deep teal hero: workspace name, a frosted glass search pill, glass circle actions
 * with a coral dot for unread counts, and the signed-in person in a glass pill.
 */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(s.bar)}>
      <button type="button" {...stylex.props(s.workspace)}>
        <span {...stylex.props(s.wsName)}>{workspace}</span>
        <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={1.5} aria-hidden />
      </button>
      <label {...stylex.props(s.search)}>
        <HugeiconsIcon icon={Search01Icon} size={17} strokeWidth={1.5} aria-hidden {...stylex.props(s.searchIcon)} />
        <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(s.input)} />
      </label>
      <div {...stylex.props(s.right)}>
        {actions.map((a) => (
          <button
            key={a.id}
            type="button"
            title={a.label}
            aria-label={a.badge ? `${a.label}, ${a.badge} new` : a.label}
            onClick={() => onAction?.(a.id)}
            {...stylex.props(s.circle)}
          >
            <HugeiconsIcon icon={a.icon} size={17} strokeWidth={1.5} aria-hidden />
            {a.badge ? <span aria-hidden {...stylex.props(s.badge)} /> : null}
          </button>
        ))}
        <button type="button" {...stylex.props(s.account)}>
          <img src={user.avatar} alt="" width={30} height={30} {...stylex.props(s.avatar)} />
          <span {...stylex.props(s.accText)}>
            <span {...stylex.props(s.accName)}>{user.name}</span>
            <span {...stylex.props(s.accRole)}>{user.role}</span>
          </span>
        </button>
      </div>
    </header>
  )
}


const s = stylex.create({
  bar: {
    display: "flex",
    alignItems: "center",
    gap: { default: 16, [NARROW]: 8 },
    width: "100%",
    minWidth: 0,
    paddingBlock: { default: 20, [NARROW]: 14 },
    paddingInline: { default: 32, [NARROW]: 16 },
    backgroundColor: "#0B5E78",
    backgroundImage: "linear-gradient(110deg, #07465A 0%, #0B5E78 55%, #17809C 100%)",
    color: "#FFFFFF",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  workspace: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    flexShrink: 1,
    minWidth: 0,
    height: 40,
    paddingInline: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#FFFFFF",
    font: "inherit",
    fontSize: 18,
    fontWeight: 500,
    letterSpacing: "-0.01em",
    cursor: "pointer",
    outlineColor: "#FFFFFF",
  },
  wsName: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  search: {
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.42)",
    backgroundColor: { default: "rgba(255,255,255,.16)", ":hover": "rgba(255,255,255,.26)" },
    backdropFilter: "blur(14px)",
    display: "flex",
    alignItems: "center",
    gap: 8,
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 40,
    maxWidth: 360,
    height: 40,
    marginInline: "auto",
    paddingInline: 12,
    borderRadius: 999,
    cursor: "text",
    outline: { default: "none", ":focus-within": "2px solid #FFFFFF" },
    outlineOffset: 2,
  },
  searchIcon: { flexShrink: 0, color: "#FFFFFF" },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#FFFFFF",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#D6EEF4" },
  },
  right: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 },
  circle: {
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.42)",
    backgroundColor: { default: "rgba(255,255,255,.16)", ":hover": "rgba(255,255,255,.26)" },
    backdropFilter: "blur(14px)",
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 40,
    height: 40,
    padding: 0,
    borderRadius: 999,
    color: "#FFFFFF",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "160ms",
    outlineColor: "#FFFFFF",
  },
  badge: {
    position: "absolute",
    top: 8,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: "#F04452",
    borderWidth: 1.5,
    borderStyle: "solid",
    borderColor: "#D6EEF4",
  },
  account: {
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.42)",
    backgroundColor: { default: "rgba(255,255,255,.16)", ":hover": "rgba(255,255,255,.26)" },
    backdropFilter: "blur(14px)",
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 40,
    paddingLeft: 4,
    paddingRight: { default: 14, [NARROW]: 4 },
    borderRadius: 999,
    color: "#FFFFFF",
    font: "inherit",
    cursor: "pointer",
    outlineColor: "#FFFFFF",
  },
  avatar: { width: 30, height: 30, borderRadius: 999, objectFit: "cover", backgroundColor: "#F9FAFA", flexShrink: 0 },
  accText: { display: { default: "grid", [NARROW]: "none" }, textAlign: "start", lineHeight: 1.15 },
  accName: { fontSize: 14, whiteSpace: "nowrap" },
  accRole: { fontSize: 11, color: "#D6EEF4", whiteSpace: "nowrap" },
})
