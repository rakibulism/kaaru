"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const NARROW = "@media (max-width: 860px)"
const MID = "@media (max-width: 1180px)"

/** Workspace, a white search pill, round action buttons and the account, straight on the canvas. */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(styles.bar)}>
      <button type="button" {...stylex.props(styles.workspace)}>
        <span aria-hidden {...stylex.props(styles.disc)} />
        <span {...stylex.props(styles.wsName)}>{workspace}</span>
        <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={1.6} aria-hidden />
      </button>
      <label {...stylex.props(styles.search)}>
        <HugeiconsIcon icon={Search01Icon} size={17} strokeWidth={1.6} aria-hidden />
        <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
      </label>
      <div {...stylex.props(styles.right)}>
        {actions.map((a) => (
          <button key={a.id} type="button" title={a.label} aria-label={a.badge ? `${a.label}, ${a.badge} new` : a.label} onClick={() => onAction?.(a.id)} {...stylex.props(styles.circle)}>
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
            {a.badge ? (
              <span aria-hidden {...stylex.props(styles.badge)}>
                {a.badge}
              </span>
            ) : null}
          </button>
        ))}
        <span {...stylex.props(styles.account)}>
          <img src={user.avatar} alt="" width={44} height={44} {...stylex.props(styles.avatar)} />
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
    display: "flex",
    alignItems: "center",
    gap: { default: 16, [NARROW]: 8 },
    minHeight: 76,
    paddingBlock: 14,
    paddingInline: { default: 24, [NARROW]: 16 },
    backgroundColor: "#EEF1F6",
    color: "#0B0D0E",
    fontFamily: "inherit",
    minWidth: 0,
  },
  workspace: {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    minWidth: 0,
    width: { default: 184, [NARROW]: "auto" },
    flexShrink: 1,
    height: 44,
    paddingInline: 4,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "#0B0D0E",
    font: "inherit",
    fontSize: 15,
    fontWeight: 500,
    cursor: "pointer",
    textAlign: "start",
  },
  disc: { width: 30, height: 30, flexShrink: 0, borderRadius: 999, backgroundColor: "#C3FF00", borderWidth: 6, borderStyle: "solid", borderColor: "#0B0D0E" },
  wsName: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", minWidth: 0 },
  search: {
    display: { default: "flex", [NARROW]: "none" },
    alignItems: "center",
    gap: 10,
    width: "min(380px, 34vw)",
    height: 44,
    paddingInline: 16,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#5F646C",
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    borderWidth: 0,
    outline: "none",
    backgroundColor: "transparent",
    color: "#0B0D0E",
    font: "inherit",
    fontSize: 14,
    "::placeholder": { color: "#5F646C" },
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
    backgroundColor: { default: "#FFFFFF", ":hover": "#EEF0F4" },
    color: "#0B0D0E",
    cursor: "pointer",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    paddingInline: 5,
    display: "inline-grid",
    placeItems: "center",
    borderRadius: 999,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#EEF1F6",
    backgroundColor: "#0B0D0E",
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: 500,
    lineHeight: 1,
  },
  account: { display: "flex", alignItems: "center", gap: 10, fontSize: 14, paddingLeft: 4 },
  avatar: { width: 44, height: 44, borderRadius: 999, objectFit: "cover", backgroundColor: "#E6E9EF", display: "block" },
  accText: { display: { default: "grid", [MID]: "none" }, gap: 1 },
  accName: { fontSize: 14, whiteSpace: "nowrap" },
  accRole: { fontSize: 12, color: "#5F646C" },
})
