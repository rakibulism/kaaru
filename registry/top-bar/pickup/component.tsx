"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const PHONE = "@media (max-width: 767px)"

/** A thin 64px bar straight on the canvas: the workspace lockup, then translucent round-square controls and you. */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(styles.bar)}>
      <span {...stylex.props(styles.lockup)}>
        <span aria-hidden {...stylex.props(styles.mark)}>
          {workspace.slice(0, 1)}
        </span>
        <span {...stylex.props(styles.word)}>{workspace}</span>
      </span>
      <div {...stylex.props(styles.actions)}>
        <label {...stylex.props(styles.search)}>
          <HugeiconsIcon icon={Search01Icon} size={17} strokeWidth={1.6} aria-hidden />
          <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
        </label>
        {actions.map((a) => (
          <button
            key={a.id}
            type="button"
            title={a.label}
            aria-label={a.badge ? `${a.label}, ${a.badge} new` : a.label}
            onClick={() => onAction?.(a.id)}
            {...stylex.props(styles.btn)}
          >
            <HugeiconsIcon icon={a.icon} size={17} strokeWidth={1.6} aria-hidden />
            {a.badge ? (
              <span aria-hidden {...stylex.props(styles.badge)}>
                {a.badge}
              </span>
            ) : null}
          </button>
        ))}
        <span {...stylex.props(styles.me)} title={`${user.name} · ${user.role}`}>
          <span {...stylex.props(styles.avatarWrap)}>
            <img src={user.avatar} alt="" width={28} height={28} {...stylex.props(styles.avatar)} />
            <span aria-hidden {...stylex.props(styles.dot)} />
          </span>
          <span {...stylex.props(styles.meText)}>
            <span {...stylex.props(styles.meName)}>{user.name}</span>
            <span {...stylex.props(styles.meRole)}>{user.role}</span>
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
    gap: 12,
    width: "100%",
    height: 64,
    paddingInline: { default: 32, [PHONE]: 16 },
    backgroundColor: "#F4F1EC",
    color: "#1F201D",
    fontFamily: "inherit",
  },
  lockup: { display: "inline-flex", alignItems: "center", gap: 10, minWidth: 0, flexShrink: 1 },
  mark: {
    display: "grid",
    placeItems: "center",
    width: 30,
    height: 30,
    flexShrink: 0,
    borderRadius: 9,
    backgroundColor: "#FF6A13",
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: 500,
  },
  word: { fontSize: 20, fontWeight: 400, letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  actions: { marginLeft: "auto", display: "flex", alignItems: "center", gap: 8, minWidth: 0 },
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 40,
    width: { default: 280, [PHONE]: 40 },
    minWidth: 40,
    flexShrink: 1,
    paddingInline: { default: 14, [PHONE]: 11 },
    borderRadius: 12,
    backgroundColor: { default: "rgba(255,255,255,.38)", ":hover": "rgba(255,255,255,.62)" },
    color: "#585652",
    outline: { default: "none", ":focus-within": "2px solid #CC4808" },
    outlineOffset: 2,
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    width: { default: "auto", [PHONE]: 0 },
    padding: 0,
    borderWidth: 0,
    outline: "none",
    backgroundColor: "transparent",
    color: "#1F201D",
    font: "inherit",
    fontSize: 14,
    "::placeholder": { color: "#585652" },
  },
  btn: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    width: 40,
    height: 40,
    padding: 0,
    borderWidth: 0,
    borderRadius: 12,
    backgroundColor: { default: "rgba(255,255,255,.38)", ":hover": "rgba(255,255,255,.62)" },
    color: "#1F201D",
    cursor: "pointer",
    outlineColor: "#CC4808",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.98)" },
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    paddingInline: 5,
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    borderRadius: 999,
    backgroundColor: "#FF6A13",
    color: "#1F201D",
    fontSize: 10,
    fontWeight: 500,
  },
  me: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    flexShrink: 0,
    height: 40,
    paddingLeft: 6,
    paddingRight: { default: 12, [PHONE]: 6 },
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,.38)",
  },
  avatarWrap: { position: "relative", display: "inline-flex" },
  avatar: { display: "block", width: 28, height: 28, borderRadius: 999, objectFit: "cover", backgroundColor: "#EAEAE7" },
  dot: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 10,
    height: 10,
    boxSizing: "border-box",
    borderRadius: 999,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#F8F4EC",
    backgroundColor: "#FF6A13",
  },
  meText: { display: { default: "grid", [PHONE]: "none" }, lineHeight: 1.15 },
  meName: { fontSize: 13, whiteSpace: "nowrap" },
  meRole: { fontSize: 11, color: "#585652" },
})
