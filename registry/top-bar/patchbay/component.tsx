"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const NARROW = "@media (max-width: 860px)"

/**
 * The header straight on the canvas with no bar behind it: wordmark left, then round hairline
 * buttons (search, alerts) and the signed-in person on the right.
 */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(styles.bar)}>
      <span {...stylex.props(styles.word)}>{workspace}</span>
      <div {...stylex.props(styles.right)}>
        <button type="button" aria-label={searchPlaceholder} title={searchPlaceholder} onClick={() => onAction?.("search")} {...stylex.props(styles.circle)}>
          <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.6} aria-hidden />
        </button>
        {actions.map((a) => (
          <button
            key={a.id}
            type="button"
            aria-label={a.badge ? `${a.label}, ${a.badge} new` : a.label}
            title={a.label}
            onClick={() => onAction?.(a.id)}
            {...stylex.props(styles.circle)}
          >
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
            {a.badge ? <span aria-hidden {...stylex.props(styles.badge)} /> : null}
          </button>
        ))}
        <span {...stylex.props(styles.account)}>
          <img src={user.avatar} alt="" width={44} height={44} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.who)}>
            <span>{user.name}</span>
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
    gap: { default: 28, [NARROW]: 12 },
    width: "100%",
    boxSizing: "border-box",
    minWidth: 0,
    paddingTop: { default: 22, [NARROW]: 12 },
    paddingBottom: { default: 8, [NARROW]: 12 },
    paddingInline: { default: 32, [NARROW]: 16 },
    color: "#141316",
    fontFamily: "inherit",
  },
  word: {
    fontSize: 20,
    fontWeight: 500,
    letterSpacing: "-0.02em",
    lineHeight: 1,
    minWidth: 0,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  right: { display: "flex", alignItems: "center", gap: 8, marginLeft: "auto", flexShrink: 0 },
  circle: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    padding: 0,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#D6D2DA",
    backgroundColor: { default: "transparent", ":hover": "rgba(20,19,22,.05)" },
    color: "#141316",
    cursor: "pointer",
    outlineColor: "#D42E74",
    outlineOffset: 3,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  badge: {
    position: "absolute",
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: "#F24C92",
    outlineWidth: 2,
    outlineStyle: "solid",
    outlineColor: "#ECE9EE",
  },
  account: { display: "flex", alignItems: "center", gap: 10, marginLeft: 6, fontSize: 14 },
  avatar: { width: 44, height: 44, borderRadius: 999, backgroundColor: "#FFF35E", objectFit: "cover", flexShrink: 0 },
  who: { display: { default: "grid", "@media (max-width: 1180px)": "none" }, lineHeight: 1.2, whiteSpace: "nowrap" },
  role: { fontSize: 12, color: "#66626C" },
})
