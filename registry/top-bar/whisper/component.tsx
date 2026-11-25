"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const NARROW = "@media (max-width: 1100px)"
const SMALL = "@media (max-width: 560px)"

export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(styles.bar)}>
      <button type="button" {...stylex.props(styles.workspace)}>
        <span {...stylex.props(styles.wsName)}>{workspace}</span>
        <HugeiconsIcon icon={ArrowDown01Icon} size={15} strokeWidth={1.6} aria-hidden />
      </button>
      <label {...stylex.props(styles.search)}>
        <span aria-hidden {...stylex.props(styles.searchIcon)}>
          <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} />
        </span>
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
            {a.badge ? <span aria-hidden {...stylex.props(styles.badge)}>{a.badge > 9 ? "9+" : a.badge}</span> : null}
          </button>
        ))}
        <span {...stylex.props(styles.account)}>
          <img src={user.avatar} alt="" width={36} height={36} {...stylex.props(styles.avatar)} />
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
    gap: { default: 12, [SMALL]: 8 },
    minHeight: 76,
    paddingBlock: 16,
    paddingInline: { default: 20, [SMALL]: 12 },
    minWidth: 0,
    backgroundColor: "#E8E9EF",
    color: "#15142A",
    fontFamily: "inherit",
  },
  workspace: {
    display: { default: "inline-flex", [SMALL]: "none" },
    alignItems: "center",
    gap: 8,
    flexShrink: 0,
    maxWidth: 200,
    height: 44,
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "rgba(255,255,255,.72)", ":hover": "rgba(255,255,255,.95)" },
    color: "#15142A",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    outlineColor: "#1E63E0",
    outlineOffset: 2,
  },
  wsName: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  search: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    flex: "1 1 auto",
    maxWidth: 420,
    minWidth: 44,
    height: 44,
    paddingLeft: 5,
    paddingRight: { default: 18, [SMALL]: 5 },
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.72)",
    color: "#5D5C70",
    cursor: "text",
    outlineColor: "#1E63E0",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-within": "solid" },
    outlineWidth: 2,
  },
  searchIcon: { display: "grid", placeItems: "center", width: 34, height: 34, flexShrink: 0, borderRadius: 999, backgroundColor: "#FFFFFF", color: "#15142A" },
  input: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#15142A",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#5D5C70" },
  },
  right: { display: "flex", alignItems: "center", gap: { default: 10, [SMALL]: 6 }, marginLeft: "auto", flexShrink: 0 },
  circle: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "rgba(255,255,255,.72)", ":hover": "rgba(255,255,255,.95)" },
    color: "#15142A",
    cursor: "pointer",
    outlineColor: "#1E63E0",
    outlineOffset: 2,
  },
  badge: {
    position: "absolute",
    top: 4,
    right: 4,
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    borderRadius: 999,
    backgroundColor: "#2F7CF6",
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: 500,
    lineHeight: "16px",
    textAlign: "center",
    boxSizing: "border-box",
    fontVariantNumeric: "tabular-nums",
  },
  account: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    height: 44,
    paddingLeft: 4,
    paddingRight: { default: 16, [NARROW]: 4 },
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.72)",
  },
  avatar: { display: "block", width: 36, height: 36, borderRadius: 999, objectFit: "cover", backgroundColor: "#17162B" },
  accText: { display: { default: "grid", [NARROW]: "none" }, lineHeight: 1.15 },
  accName: { fontSize: 14, fontWeight: 500, whiteSpace: "nowrap" },
  accRole: { fontSize: 12, color: "#5D5C70" },
})
