"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const NARROW = "@media (max-width: 1100px)"
const PHONE = "@media (max-width: 640px)"

/**
 * Straight on the warm canvas: the workspace and a wide search as white pills on the left,
 * round white buttons and the account pill on the right. Alerts carry a small red lamp.
 */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(styles.bar)}>
      <button type="button" onClick={() => onAction?.("workspace")} {...stylex.props(styles.pill, styles.workspace)}>
        <span {...stylex.props(styles.ellipsis)}>{workspace}</span>
        <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={1.8} aria-hidden />
      </button>
      <label {...stylex.props(styles.search)}>
        <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} aria-hidden />
        <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
      </label>
      <div {...stylex.props(styles.right)}>
        {actions.map((a) => (
          <button
            key={a.id}
            type="button"
            title={a.label}
            aria-label={a.badge ? `${a.label}, ${a.badge} new` : a.label}
            onClick={() => onAction?.(a.id)}
            {...stylex.props(styles.circle)}
          >
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
            {a.badge ? <span aria-hidden {...stylex.props(styles.badge)} /> : null}
          </button>
        ))}
        <button type="button" onClick={() => onAction?.("account")} aria-label={`${user.name}, ${user.role}`} {...stylex.props(styles.account)}>
          <img src={user.avatar} alt="" width={36} height={36} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.accName)}>{user.name}</span>
        </button>
      </div>
    </header>
  )
}

const styles = stylex.create({
  bar: {
    display: "flex",
    alignItems: "center",
    gap: { default: 12, [PHONE]: 8 },
    minWidth: 0,
    paddingTop: { default: 22, [PHONE]: 12 },
    paddingBottom: { default: 10, [PHONE]: 12 },
    paddingInlineStart: { default: 20, [PHONE]: 12 },
    paddingInlineEnd: { default: 28, [PHONE]: 12 },
    backgroundColor: "#EEEDE8",
    color: "#141312",
    fontFamily: "inherit",
  },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 44,
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#EDECE7" },
    color: "#141312",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
    outlineColor: "#141312",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  workspace: { flexShrink: 1, minWidth: 0, maxWidth: { default: 220, [PHONE]: 140 } },
  ellipsis: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  search: {
    display: { default: "flex", [PHONE]: "none" },
    alignItems: "center",
    gap: 10,
    flexShrink: 1,
    minWidth: 0,
    width: "min(380px, 40vw)",
    height: 44,
    paddingInline: 18,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#5F5D57",
    outlineColor: "#141312",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-within": "solid" },
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#141312",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#5F5D57" },
  },
  right: { display: "flex", alignItems: "center", gap: 8, marginLeft: "auto", flexShrink: 0 },
  circle: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#EDECE7" },
    color: "#141312",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
    outlineColor: "#141312",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  badge: {
    position: "absolute",
    top: 10,
    right: 11,
    width: 9,
    height: 9,
    boxSizing: "border-box",
    borderRadius: 999,
    backgroundColor: "#E1382D",
    borderWidth: 1.5,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
  },
  account: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    height: 44,
    paddingInlineStart: 4,
    paddingInlineEnd: { default: 16, [NARROW]: 4 },
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#EDECE7" },
    color: "#141312",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    outlineColor: "#141312",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  avatar: { width: 36, height: 36, borderRadius: 999, objectFit: "cover", backgroundColor: "#E1DFD8" },
  accName: { display: { default: "inline", [NARROW]: "none" }, whiteSpace: "nowrap" },
})
