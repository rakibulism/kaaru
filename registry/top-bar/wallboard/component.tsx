"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const NARROW = "@media (max-width: 1180px)"
const PHONE = "@media (max-width: 640px)"

export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(styles.bar)}>
      <button type="button" aria-label={`Workspace: ${workspace}`} {...stylex.props(styles.workspace)}>
        <span aria-hidden {...stylex.props(styles.square)} />
        <span {...stylex.props(styles.workspaceName)}>{workspace}</span>
        <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={1.6} aria-hidden />
      </button>
      <div {...stylex.props(styles.right)}>
        <label {...stylex.props(styles.search)}>
          <HugeiconsIcon icon={Search01Icon} size={17} strokeWidth={1.6} aria-hidden {...stylex.props(styles.searchIcon)} />
          <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
        </label>
        {actions.map((a) => (
          <button key={a.id} type="button" aria-label={a.label} title={a.label} onClick={() => onAction?.(a.id)} {...stylex.props(styles.circle)}>
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
            {a.badge ? <span {...stylex.props(styles.badge)}>{a.badge}</span> : null}
          </button>
        ))}
        <span {...stylex.props(styles.user)}>
          <img src={user.avatar} alt="" width={44} height={44} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.who)}>
            <span {...stylex.props(styles.name)}>{user.name}</span>
            <span {...stylex.props(styles.role)}>{user.role}</span>
          </span>
        </span>
      </div>
    </header>
  )
}

const styles = stylex.create({
  bar: {
    display: "flex",
    alignItems: "center",
    gap: { default: 20, [PHONE]: 8 },
    paddingBlock: 18,
    paddingInline: { default: 28, [NARROW]: 20, [PHONE]: 12 },
    backgroundColor: "#F6F6F6",
    color: "#1B1A1D",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
    minWidth: 0,
  },
  workspace: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 44,
    minWidth: 0,
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#1B1A1D", ":hover": "#38373B" },
    color: "#FFFFFF",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#FF6A00",
    outlineOffset: 3,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  workspaceName: { overflow: "hidden", textOverflow: "ellipsis" },
  square: { width: 12, height: 12, flexShrink: 0, borderRadius: 4, backgroundColor: "#FF6A00" },
  right: { display: "flex", alignItems: "center", gap: 8, marginLeft: "auto", flexShrink: 0 },
  search: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: { default: 300, [NARROW]: 220, [PHONE]: 44 },
    height: 44,
    paddingInline: { default: 16, [PHONE]: 13 },
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#FFFFFF", ":focus-within": "#FFFFFF" },
    color: "#6B6B70",
    overflow: "hidden",
    cursor: "text",
  },
  searchIcon: { flexShrink: 0 },
  input: {
    flexGrow: 1,
    minWidth: 0,
    borderWidth: 0,
    padding: 0,
    backgroundColor: "transparent",
    color: "#1B1A1D",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#6B6B70" },
  },
  circle: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F2F2F3" },
    color: "#1B1A1D",
    cursor: "pointer",
    outlineColor: "#FF6A00",
    outlineOffset: 3,
  },
  badge: {
    position: "absolute",
    top: 2,
    right: 2,
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    borderRadius: 999,
    backgroundColor: "#FF6A00",
    color: "#1B1A1D",
    fontSize: 10,
    fontWeight: 600,
    lineHeight: "16px",
    textAlign: "center",
    fontVariantNumeric: "tabular-nums",
  },
  user: { display: "flex", alignItems: "center", gap: 10, minWidth: 0 },
  avatar: { width: 44, height: 44, borderRadius: 999, objectFit: "cover", backgroundColor: "#FF6A00", flexShrink: 0 },
  who: { display: { default: "grid", [NARROW]: "none" }, minWidth: 0 },
  name: { fontSize: 14, fontWeight: 500, whiteSpace: "nowrap" },
  role: { fontSize: 12, color: "#6B6B70" },
})
