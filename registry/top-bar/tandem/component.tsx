"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon, ServerStack01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

/**
 * A header straight on the canvas: the workspace in a gray pill with a round icon, a pill search, then
 * round gray icon buttons and the signed-in person's photo on the right.
 */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(s.bar)}>
      <button type="button" {...stylex.props(s.context)}>
        <span aria-hidden {...stylex.props(s.ctxIcon)}>
          <HugeiconsIcon icon={ServerStack01Icon} size={16} strokeWidth={1.6} />
        </span>
        <span {...stylex.props(s.ctxName)}>{workspace}</span>
        <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={1.6} aria-hidden />
      </button>
      <label {...stylex.props(s.search)}>
        <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.6} aria-hidden {...stylex.props(s.searchIcon)} />
        <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(s.input)} />
      </label>
      <div {...stylex.props(s.right)}>
        {actions.map((a) => (
          <button key={a.id} type="button" title={a.label} aria-label={a.badge ? `${a.label}, ${a.badge} new` : a.label} onClick={() => onAction?.(a.id)} {...stylex.props(s.circle)}>
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
            {a.badge ? <span aria-hidden {...stylex.props(s.badge)} /> : null}
          </button>
        ))}
        <img src={user.avatar} alt={`${user.name}, ${user.role}`} title={`${user.name}, ${user.role}`} width={44} height={44} {...stylex.props(s.avatar)} />
      </div>
    </header>
  )
}

const s = stylex.create({
  bar: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    minWidth: 0,
    minHeight: 44,
    paddingBlock: 14,
    paddingInline: "clamp(16px, 3vw, 32px)",
    backgroundColor: "#F2F1F6",
    color: "#0B0B0F",
    fontFamily: "inherit",
    fontSize: 14,
  },
  context: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    height: 44,
    flexShrink: 1,
    minWidth: 44,
    maxWidth: "40%",
    paddingLeft: 4,
    paddingRight: 14,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#E8E7EE", ":hover": "#DCDBE2" },
    color: "#0B0B0F",
    font: "inherit",
    fontSize: 14,
    cursor: "pointer",
    outlineColor: "#7000FF",
    outlineOffset: 2,
  },
  ctxIcon: { display: "inline-grid", placeItems: "center", flexShrink: 0, width: 36, height: 36, borderRadius: 999, backgroundColor: "#F4F3F8" },
  ctxName: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 },
  search: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
    maxWidth: 420,
    height: 44,
    paddingInline: 16,
    borderRadius: 999,
    backgroundColor: "#E8E7EE",
    outlineStyle: { default: "none", ":focus-within": "solid" },
    outlineWidth: 2,
    outlineColor: "#7000FF",
    outlineOffset: 2,
  },
  searchIcon: { flexShrink: 0, color: "#5E5D63" },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    borderWidth: 0,
    padding: 0,
    backgroundColor: "transparent",
    color: "#0B0B0F",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#5E5D63" },
  },
  right: { display: "flex", alignItems: "center", gap: 6, marginLeft: "auto", flexShrink: 0 },
  circle: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#E8E7EE", ":hover": "#DCDBE2" },
    color: "#0B0B0F",
    cursor: "pointer",
    outlineColor: "#7000FF",
    outlineOffset: 2,
  },
  badge: {
    position: "absolute",
    top: 4,
    right: 5,
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: "#0B0B0F",
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#E8E7EE",
    boxSizing: "content-box",
  },
  avatar: { width: 44, height: 44, flexShrink: 0, borderRadius: 999, objectFit: "cover", backgroundColor: "#90FF00" },
})
