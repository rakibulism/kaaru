"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

/** Glass search pill with a ⌘K hint on the left; round action buttons and the account on the right. */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <label {...stylex.props(styles.search)}>
        <HugeiconsIcon icon={Search01Icon} size={17} strokeWidth={1.6} aria-hidden />
        <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
        <kbd {...stylex.props(styles.kbd)}>⌘K</kbd>
      </label>
      <div {...stylex.props(styles.right)}>
        {actions.map((a) => (
          <button key={a.id} type="button" aria-label={a.label} title={a.label} onClick={() => onAction?.(a.id)} {...stylex.props(styles.round)}>
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
            {a.badge ? <span {...stylex.props(styles.badge)}>{a.badge}</span> : null}
          </button>
        ))}
        <div {...stylex.props(styles.account)}>
          <span {...stylex.props(styles.accountText)}>
            <span {...stylex.props(styles.accountName)}>{user.name}</span>
            <span {...stylex.props(styles.accountMeta)}>
              {workspace} · {user.role}
            </span>
          </span>
          <img src={user.avatar} alt="" width={42} height={42} {...stylex.props(styles.avatar)} />
        </div>
      </div>
    </header>
  )
}

const NARROW = "@media (max-width: 640px)"

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    paddingBlock: 20,
    paddingInline: { default: 32, [NARROW]: 16 },
    backgroundColor: "#E3E4E6",
    color: "#111214",
    fontFamily: "inherit",
  },
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
    maxWidth: 420,
    height: 44,
    paddingInline: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#DCDDE0",
    backgroundColor: "rgba(250,250,250,.7)",
    color: "#5D5F66",
    ":focus-within": { borderColor: "#111214" },
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#111214",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#5D5F66" },
  },
  kbd: {
    display: { default: "inline", [NARROW]: "none" },
    fontFamily: '"Geist Mono", ui-monospace, Menlo, monospace',
    fontSize: 11,
    paddingInline: 7,
    paddingBlock: 3,
    borderRadius: 8,
    backgroundColor: "#F0F0F1",
    color: "#5D5F66",
  },
  right: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0 },
  round: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 42,
    height: 42,
    padding: 0,
    borderWidth: 0,
    borderRadius: "50%",
    backgroundColor: { default: "#FAFAFA", ":hover": "#FFFFFF" },
    color: "#111214",
    cursor: "pointer",
    outlineColor: "#111214",
    outlineOffset: 2,
    transform: { default: null, ":active": "scale(0.97)" },
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    display: "grid",
    placeItems: "center",
    minWidth: 18,
    height: 18,
    paddingInline: 4,
    boxSizing: "border-box",
    borderRadius: 999,
    backgroundColor: "#E4F24A",
    color: "#111214",
    fontSize: 10.5,
    fontWeight: 700,
  },
  account: { display: "flex", alignItems: "center", gap: 12, marginLeft: 4 },
  accountText: { display: { default: "grid", [NARROW]: "none" }, textAlign: "right" },
  accountName: { fontSize: 14, fontWeight: 700, whiteSpace: "nowrap" },
  accountMeta: { fontSize: 12.5, color: "#5D5F66", whiteSpace: "nowrap" },
  avatar: { flexShrink: 0, width: 42, height: 42, borderRadius: "50%", objectFit: "cover", backgroundColor: "#FAFAFA" },
})
