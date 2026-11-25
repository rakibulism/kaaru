"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const SMALL = "@media (max-width: 560px)"

/** Bold wordmark, a charcoal search pill in the middle, round knobs and an outlined account pill. */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(styles.bar)}>
      <span {...stylex.props(styles.word)}>{workspace}</span>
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
            {...stylex.props(styles.knob)}
          >
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
            {a.badge ? <i aria-hidden {...stylex.props(styles.dot)} /> : null}
          </button>
        ))}
        <span {...stylex.props(styles.account)}>
          <img src={user.avatar} alt="" width={34} height={34} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.accountText)}>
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
    gap: { default: 12, [PHONE]: 8 },
    minHeight: { default: 84, [PHONE]: 64 },
    paddingInline: { default: 20, [PHONE]: 12 },
    backgroundColor: "#101010",
    color: "#ffffff",
    fontFamily: "inherit",
    minWidth: 0,
  },
  word: { display: { default: "inline", [SMALL]: "none" }, fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", marginRight: 8, whiteSpace: "nowrap" },
  search: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    flexGrow: 1,
    maxWidth: 440,
    minWidth: 0,
    height: { default: 44, [PHONE]: 40 },
    marginInline: { default: "auto", [PHONE]: 0 },
    paddingInline: { default: 18, [PHONE]: 12 },
    borderRadius: { default: 999, [PHONE]: 14 },
    backgroundColor: "#222222",
    color: "#9e9e9e",
    fontSize: 14,
    outlineColor: "#d7ff00",
    outlineWidth: { default: 0, ":focus-within": 2 },
    outlineStyle: "solid",
    outlineOffset: 2,
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#ffffff",
    font: "inherit",
    outline: "none",
    "::placeholder": { color: "#9e9e9e" },
  },
  right: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0 },
  knob: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: { default: 44, [PHONE]: 40 },
    height: { default: 44, [PHONE]: 40 },
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#333333", ":hover": "#404040" },
    color: "#ffffff",
    cursor: "pointer",
    outlineColor: "#d7ff00",
    outlineOffset: 2,
  },
  dot: { position: "absolute", top: 11, right: 12, width: 7, height: 7, borderRadius: 999, backgroundColor: "#ff7a6b", outlineWidth: 2, outlineStyle: "solid", outlineColor: "#333333" },
  account: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    height: { default: 44, [PHONE]: 40 },
    paddingLeft: 4,
    paddingRight: { default: 18, [SMALL]: 4 },
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.10)",
  },
  avatar: { display: "block", width: { default: 34, [PHONE]: 30 }, height: { default: 34, [PHONE]: 30 }, borderRadius: 999, objectFit: "cover", backgroundColor: "#e9e2d4", flexShrink: 0 },
  accountText: { display: { default: "grid", [SMALL]: "none" }, lineHeight: 1.2 },
  name: { fontSize: 14, fontWeight: 600, whiteSpace: "nowrap" },
  role: { fontSize: 12, color: "#9e9e9e", whiteSpace: "nowrap" },
})
