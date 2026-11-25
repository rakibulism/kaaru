"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

/** Dark top bar: workspace on the left, a glass search capsule in the middle, outline circles and a charcoal account pill on the right. */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <span {...stylex.props(styles.workspace)}>{workspace}</span>
      <label {...stylex.props(styles.search)}>
        <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.5} aria-hidden />
        <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
      </label>
      <div {...stylex.props(styles.right)}>
        {actions.map((a) => (
          <button key={a.id} type="button" aria-label={a.label} title={a.label} onClick={() => onAction?.(a.id)} {...stylex.props(styles.circle)}>
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.5} aria-hidden />
            {a.badge ? <span {...stylex.props(styles.badge)}>{a.badge}</span> : null}
          </button>
        ))}
        <button type="button" aria-label={`${user.name}, ${user.role}`} {...stylex.props(styles.acct)}>
          <img src={user.avatar} alt="" width={40} height={40} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.acctText)}>
            <span {...stylex.props(styles.acctName)}>{user.name}</span>
            <span {...stylex.props(styles.acctPlan)}>{user.role}</span>
          </span>
          <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={1.5} aria-hidden />
        </button>
      </div>
    </header>
  )
}

const MID = "@media (max-width: 1100px)"
const NARROW = "@media (max-width: 640px)"

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    width: "100%",
    display: "grid",
    gridTemplateColumns: { default: "1fr minmax(0, 420px) 1fr", [MID]: "auto minmax(0, 1fr) auto" },
    alignItems: "center",
    gap: { default: 16, [NARROW]: 10 },
    paddingBlock: 20,
    paddingInline: { default: 28, [NARROW]: 16 },
    backgroundColor: "#0E0E10",
    color: "#F4F4F6",
    fontFamily: "inherit",
  },
  workspace: { fontSize: 20, fontWeight: 500, letterSpacing: "-0.03em", whiteSpace: "nowrap", display: { default: "inline", [NARROW]: "none" } },
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    minWidth: 0,
    height: 48,
    paddingInline: 18,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    backgroundColor: "rgba(24,24,27,.72)",
    backdropFilter: "saturate(1.6) blur(24px)",
    color: "#A6A6B0",
    ":focus-within": { borderColor: "#33333A" },
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#F4F4F6",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#A6A6B0" },
  },
  right: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10 },
  circle: {
    position: "relative",
    display: { default: "inline-grid", [NARROW]: "none" },
    placeItems: "center",
    width: 40,
    height: 40,
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#33333A",
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#222226" },
    color: "#F4F4F6",
    cursor: "pointer",
    outlineColor: "#DDF247",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(0.97)" },
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    minWidth: 18,
    height: 18,
    paddingInline: 4,
    borderRadius: 999,
    backgroundColor: "#FF6FB1",
    color: "#141416",
    fontSize: 10.5,
    fontWeight: 600,
  },
  acct: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    height: 48,
    paddingLeft: 4,
    paddingRight: 12,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#18181B", ":hover": "#222226" },
    color: "#F4F4F6",
    font: "inherit",
    cursor: "pointer",
    outlineColor: "#DDF247",
    outlineOffset: 2,
  },
  avatar: { width: 40, height: 40, borderRadius: 999, objectFit: "cover", backgroundImage: "linear-gradient(135deg, #F6C1DD, #F7E3A1)" },
  acctText: { display: { default: "grid", [MID]: "none" }, textAlign: "left", lineHeight: 1.2 },
  acctName: { fontSize: 14, fontWeight: 500, whiteSpace: "nowrap" },
  acctPlan: { fontSize: 12, color: "#A6A6B0", whiteSpace: "nowrap" },
})
