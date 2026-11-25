"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const SMALL = "@media (max-width: 600px)"

/** White pills on the soft gray canvas: mark, workspace switcher, search with a shortcut key, round buttons, the photo. */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(styles.bar)}>
      <span aria-hidden {...stylex.props(styles.mark)}>
        <svg width={22} height={22} viewBox="0 0 24 24">
          <circle cx={6.5} cy={6.5} r={4.5} fill="currentColor" opacity={0.32} />
          <circle cx={17.5} cy={6.5} r={4.5} fill="currentColor" opacity={0.32} />
          <circle cx={6.5} cy={17.5} r={4.5} fill="currentColor" opacity={0.32} />
          <circle cx={17.5} cy={17.5} r={4.5} fill="currentColor" />
        </svg>
      </span>
      <div {...stylex.props(styles.tray)}>
        <button type="button" onClick={() => onAction?.("workspace")} {...stylex.props(styles.workspace)}>
          <span {...stylex.props(styles.workspaceName)}>{workspace}</span>
          <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={1.6} aria-hidden />
        </button>
      </div>
      <div {...stylex.props(styles.right)}>
        <label {...stylex.props(styles.search)}>
          <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} aria-hidden />
          <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
          <kbd {...stylex.props(styles.kbd)}>⌘K</kbd>
        </label>
        {actions.map((a) => (
          <button key={a.id} type="button" aria-label={a.badge ? `${a.label}, ${a.badge} new` : a.label} title={a.label} onClick={() => onAction?.(a.id)} {...stylex.props(styles.circle)}>
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
            {a.badge ? <span aria-hidden {...stylex.props(styles.badge)}>{a.badge}</span> : null}
          </button>
        ))}
        <img src={user.avatar} alt={`${user.name}, ${user.role}`} title={`${user.name}, ${user.role}`} width={44} height={44} {...stylex.props(styles.avatar)} />
      </div>
    </header>
  )
}

const styles = stylex.create({
  bar: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: { default: 16, [SMALL]: 8 },
    minHeight: 48,
    width: "100%",
    paddingBlock: 12,
    paddingInline: 16,
    backgroundColor: "#EEEEEE",
    color: "#111111",
    fontFamily: "inherit",
  },
  mark: { display: "inline-grid", placeItems: "center", width: 44, height: 44, flexShrink: 0, borderRadius: 14, backgroundColor: "#1A1A1C", color: "#DCFF44" },
  tray: { display: "flex", minWidth: 0, padding: 4, borderRadius: 999, backgroundColor: "#FFFFFF" },
  workspace: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 38,
    minWidth: 0,
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#111111", ":hover": "#2B2B2B" },
    color: "#FFFFFF",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    outlineOffset: 2,
  },
  workspaceName: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  right: { display: "flex", alignItems: "center", gap: 8, marginLeft: "auto", minWidth: 0 },
  search: {
    boxSizing: "border-box",
    display: { default: "flex", [SMALL]: "none" },
    alignItems: "center",
    gap: 8,
    width: 260,
    minWidth: 0,
    flexShrink: 1,
    height: 44,
    paddingLeft: 16,
    paddingRight: 8,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#696969",
    cursor: "text",
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#111111",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#696969" },
  },
  kbd: {
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    height: 24,
    paddingInline: 8,
    borderRadius: 999,
    backgroundColor: "#F7F8F3",
    color: "#696969",
    fontFamily: "inherit",
    fontSize: 11,
  },
  circle: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    flexShrink: 0,
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: "#FFFFFF", ":hover": "#E3E3E0" },
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#111111",
    cursor: "pointer",
    outlineOffset: 2,
    transitionProperty: "border-color",
    transitionDuration: "160ms",
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    display: "inline-grid",
    placeItems: "center",
    minWidth: 18,
    height: 18,
    paddingInline: 5,
    boxSizing: "border-box",
    borderRadius: 999,
    backgroundColor: "#DCFF44",
    color: "#111111",
    fontSize: 10,
    fontWeight: 700,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#EEEEEE",
  },
  avatar: { width: 44, height: 44, flexShrink: 0, borderRadius: 999, objectFit: "cover", backgroundColor: "#DCFF44", borderWidth: 2, borderStyle: "solid", borderColor: "#FFFFFF", boxSizing: "border-box" },
})
