"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Building03Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const NARROW = "@media (max-width: 860px)"

/** Search, a workspace chip with a yellow round icon, round white actions and a square photo, on the warm canvas. */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(styles.bar)}>
      <label {...stylex.props(styles.search)}>
        <HugeiconsIcon icon={Search01Icon} size={17} strokeWidth={1.6} aria-hidden {...stylex.props(styles.searchIcon)} />
        <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
      </label>
      <div {...stylex.props(styles.right)}>
        <button type="button" onClick={() => onAction?.("workspace")} {...stylex.props(styles.chip)}>
          <span aria-hidden {...stylex.props(styles.chipIcon)}>
            <HugeiconsIcon icon={Building03Icon} size={15} strokeWidth={1.6} />
          </span>
          <span {...stylex.props(styles.chipText)}>{workspace}</span>
        </button>
        {actions.map((a) => (
          <button key={a.id} type="button" aria-label={a.badge ? `${a.label}, ${a.badge} new` : a.label} title={a.label} onClick={() => onAction?.(a.id)} {...stylex.props(styles.circle)}>
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
            {a.badge ? <span aria-hidden {...stylex.props(styles.badge)}>{a.badge}</span> : null}
          </button>
        ))}
        <span {...stylex.props(styles.account)}>
          <img src={user.avatar} alt="" width={44} height={44} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.accText)}>
            <span>{user.name}</span>
            <span {...stylex.props(styles.org)}>{user.role}</span>
          </span>
        </span>
      </div>
    </header>
  )
}

const styles = stylex.create({
  bar: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: 12,
    paddingTop: { default: 22, [NARROW]: 12 },
    paddingBottom: { default: 14, [NARROW]: 12 },
    paddingInline: { default: 28, [NARROW]: 16 },
    backgroundColor: "#EEEEEB",
    color: "#0A0A0A",
    fontFamily: "inherit",
    fontSize: 14,
  },
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    flexGrow: { default: 0, [NARROW]: 1 },
    width: { default: "min(380px, 36vw)", [NARROW]: "auto" },
    minWidth: 44,
    height: 44,
    paddingInline: { default: 18, [NARROW]: 13 },
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#62625C",
    overflow: "hidden",
    cursor: "text",
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#0A0A0A",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#62625C" },
  },
  right: { display: "flex", alignItems: "center", gap: 8, marginLeft: "auto", flexShrink: 0 },
  chip: {
    display: { default: "inline-flex", [NARROW]: "none" },
    alignItems: "center",
    gap: 8,
    minWidth: 0,
    height: 44,
    paddingLeft: 6,
    paddingRight: 18,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F4F4F1" },
    color: "#0A0A0A",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  chipIcon: { display: "inline-grid", placeItems: "center", width: 32, height: 32, flexShrink: 0, borderRadius: 999, backgroundColor: "#F1F42B", color: "#0A0A0A" },
  chipText: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 180 },
  circle: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F4F4F1" },
    color: "#0A0A0A",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  badge: {
    position: "absolute",
    top: 4,
    right: 2,
    display: "inline-flex",
    alignItems: "center",
    height: 16,
    paddingInline: 4,
    borderRadius: 3,
    backgroundColor: "#F1F42B",
    color: "#0A0A0A",
    fontSize: 10,
    fontWeight: 600,
    outlineWidth: 1,
    outlineStyle: "solid",
    outlineColor: "#0A0A0A",
  },
  account: { display: "flex", alignItems: "center", gap: 10, marginLeft: 6, flexShrink: 0 },
  avatar: { width: 44, height: 44, borderRadius: 12, objectFit: "cover", backgroundColor: "#F1F42B" },
  accText: { display: { default: "grid", "@media (max-width: 1180px)": "none" }, fontSize: 14, lineHeight: 1.25, whiteSpace: "nowrap" },
  org: { fontSize: 12, color: "#62625C" },
  searchIcon: { flexShrink: 0 },
})
