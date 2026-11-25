"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(styles.bar)}>
      <span {...stylex.props(styles.pill, styles.company)}>
        <span aria-hidden {...stylex.props(styles.dot)} />
        <span {...stylex.props(styles.companyName)}>{workspace}</span>
      </span>
      <label {...stylex.props(styles.pill, styles.search)}>
        <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} aria-hidden />
        <span {...stylex.props(styles.sr)}>{searchPlaceholder}</span>
        <input type="search" placeholder={searchPlaceholder} {...stylex.props(styles.input)} />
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
            {a.badge ? <span aria-hidden {...stylex.props(styles.badge)}>{a.badge}</span> : null}
          </button>
        ))}
        <img src={user.avatar} alt={`${user.name}, ${user.role}`} title={`${user.name}, ${user.role}`} width={40} height={40} {...stylex.props(styles.avatar)} />
      </div>
    </header>
  )
}

const SMALL = "@media (max-width: 600px)"

const styles = stylex.create({
  bar: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    minHeight: 72,
    minWidth: 0,
    paddingInline: { default: 16, [SMALL]: 12 },
    backgroundColor: "#141618",
    color: "#F2F4F3",
    fontFamily: "inherit",
  },
  pill: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 40,
    paddingInline: 16,
    borderRadius: 999,
    backgroundColor: "#2A2C2E",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderTopColor: "rgba(255,255,255,0.07)",
    fontSize: 13,
    minWidth: 0,
  },
  company: { display: { default: "flex", [SMALL]: "none" }, flexShrink: 0 },
  dot: { width: 7, height: 7, borderRadius: 999, backgroundColor: "#3DDC68" },
  companyName: { color: "#F2F4F3", whiteSpace: "nowrap" },
  search: {
    flexGrow: 1,
    maxWidth: 380,
    color: "#99A8A3",
    backgroundColor: "transparent",
    borderColor: "rgba(255,255,255,0.08)",
    borderTopColor: "rgba(255,255,255,0.08)",
    cursor: "text",
    outlineColor: "#3DDC68",
    ":focus-within": { outlineWidth: 2, outlineStyle: "solid", outlineOffset: 2 },
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#F2F4F3",
    font: "inherit",
    fontSize: 13,
    outline: "none",
    "::placeholder": { color: "#99A8A3" },
  },
  right: { display: "flex", alignItems: "center", gap: 8, marginLeft: "auto", flexShrink: 0 },
  circle: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 40,
    height: 40,
    padding: 0,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderTopColor: "rgba(255,255,255,0.07)",
    backgroundColor: { default: "#2A2C2E", ":hover": "#373739" },
    color: { default: "#99A8A3", ":hover": "#F2F4F3" },
    cursor: "pointer",
    outlineColor: "#3DDC68",
    outlineOffset: 2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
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
    borderRadius: 999,
    backgroundColor: "#E65753",
    color: "#F2F4F3",
    fontSize: 10,
    lineHeight: 1,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#141618",
  },
  avatar: { borderRadius: 999, objectFit: "cover", backgroundColor: "#2A2C2E", flexShrink: 0 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
