"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const PHONE = "@media (max-width: 720px)"
const MID = "@media (max-width: 1100px)"

/** Charcoal strip: the workspace as the chosen pill, then search, action circles and the account pill. */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(styles.bar)}>
      <span {...stylex.props(styles.workspace)}>{workspace}</span>
      <div {...stylex.props(styles.right)}>
        <label {...stylex.props(styles.search)}>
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
            {...stylex.props(styles.circle)}
          >
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
            {a.badge ? (
              <span aria-hidden {...stylex.props(styles.badge)}>
                {a.badge}
              </span>
            ) : null}
          </button>
        ))}
        <span {...stylex.props(styles.account)}>
          <img src={user.avatar} alt="" width={32} height={32} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.accText)}>
            <span {...stylex.props(styles.accName)}>{user.name}</span>
            <span {...stylex.props(styles.accRole)}>{user.role}</span>
          </span>
        </span>
      </div>
    </header>
  )
}

const styles = stylex.create({
  bar: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    flexWrap: { default: "nowrap", [PHONE]: "wrap" },
    gap: 12,
    width: "100%",
    minHeight: 92,
    paddingBlock: { default: 24, [PHONE]: 16 },
    paddingInline: { default: 24, [PHONE]: 16 },
    backgroundColor: "#161616",
    color: "#E6E6E6",
    fontFamily: "inherit",
  },
  workspace: {
    display: "inline-flex",
    alignItems: "center",
    height: 40,
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#A1A1A1",
    borderRadius: 999,
    backgroundColor: "#A1A1A1",
    color: "#161616",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  right: { display: "flex", alignItems: "center", gap: 8, marginLeft: "auto", minWidth: 0, flexShrink: 1 },
  search: {
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#2E2E2E",
    borderRadius: 999,
    backgroundColor: "rgba(22,22,22,.72)",
    color: "#9A9A9A",
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 40,
    width: { default: 260, [MID]: 40 },
    flexShrink: 1,
    minWidth: 40,
    boxSizing: "border-box",
    paddingInline: { default: 14, [MID]: 10 },
    outline: { default: "none", ":focus-within": "2px solid #E6E6E6" },
    outlineOffset: 2,
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    width: { default: "auto", [MID]: 0 },
    padding: 0,
    borderWidth: 0,
    outline: "none",
    backgroundColor: "transparent",
    color: "#E6E6E6",
    font: "inherit",
    fontSize: 14,
    "::placeholder": { color: "#9A9A9A" },
  },
  circle: {
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#2E2E2E",
    borderRadius: 999,
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    width: 40,
    height: 40,
    padding: 0,
    backgroundColor: { default: "rgba(22,22,22,.72)", ":hover": "#2D2D2D" },
    color: { default: "#9A9A9A", ":hover": "#E6E6E6" },
    cursor: "pointer",
    outlineColor: "#E6E6E6",
    outlineOffset: 2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    paddingInline: 5,
    boxSizing: "border-box",
    display: "inline-grid",
    placeItems: "center",
    borderRadius: 999,
    backgroundColor: "#FF5401",
    color: "#161616",
    fontSize: 10,
    fontWeight: 600,
  },
  account: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    flexShrink: 0,
    height: 40,
    paddingLeft: 4,
    paddingRight: { default: 16, [MID]: 4 },
    borderRadius: 999,
    backgroundColor: "#2D2D2D",
    color: "#E6E6E6",
    fontSize: 14,
  },
  avatar: { width: 32, height: 32, borderRadius: 999, objectFit: "cover", backgroundColor: "#A1A1A1" },
  accText: { display: { default: "grid", [MID]: "none" }, lineHeight: 1.15 },
  accName: { fontSize: 14, whiteSpace: "nowrap" },
  accRole: { fontSize: 11, color: "#9A9A9A" },
})
