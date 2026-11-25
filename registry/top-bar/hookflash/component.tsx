"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const NARROW = "@media (max-width: 1100px)"
const PHONE = "@media (max-width: 640px)"

/**
 * Straight on the canvas, no panel: the workspace as a white pill with a flame chevron, a frosted
 * glass search pill, and a burnt-black capsule of round buttons that ends with the signed-in person.
 */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction }: TopBarProps) {
  return (
    <header {...stylex.props(styles.bar)}>
      <button type="button" onClick={() => onAction?.("workspace")} {...stylex.props(styles.workspace)}>
        <span {...stylex.props(styles.wsName)}>{workspace}</span>
        <span aria-hidden {...stylex.props(styles.chev)}>
          <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={1.6} />
        </span>
      </button>
      <label {...stylex.props(styles.search)}>
        <span aria-hidden {...stylex.props(styles.searchIcon)}>
          <HugeiconsIcon icon={Search01Icon} size={15} strokeWidth={1.6} />
        </span>
        <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
      </label>
      <div {...stylex.props(styles.capsule)}>
        {actions.map((a) => (
          <button key={a.id} type="button" title={a.label} aria-label={a.badge ? `${a.label}, ${a.badge} new` : a.label} onClick={() => onAction?.(a.id)} {...stylex.props(styles.round)}>
            <HugeiconsIcon icon={a.icon} size={18} strokeWidth={1.6} aria-hidden />
            {a.badge ? <span aria-hidden {...stylex.props(styles.badge)}>{a.badge}</span> : null}
          </button>
        ))}
        <button type="button" onClick={() => onAction?.("account")} aria-label={`${user.name}, ${user.role}`} {...stylex.props(styles.account)}>
          <img src={user.avatar} alt="" width={30} height={30} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.accName)}>{user.name}</span>
        </button>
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
    minWidth: 0,
    paddingBlock: 12,
    paddingInline: { default: 10, [PHONE]: 0 },
    color: "#1E1214",
    fontFamily: "inherit",
  },
  workspace: {
    display: { default: "inline-flex", [PHONE]: "none" },
    alignItems: "center",
    gap: 8,
    height: 46,
    maxWidth: 220,
    paddingLeft: 18,
    paddingRight: 6,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#FFF8F4" },
    color: "#1E1214",
    font: "inherit",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    flexShrink: 0,
    transitionProperty: "transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.98)" },
    outlineColor: "#1E1214",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  wsName: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  chev: { display: "inline-grid", placeItems: "center", width: 34, height: 34, borderRadius: 999, backgroundColor: "#FF7A3D", color: "#1E1214", flexShrink: 0 },
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
    maxWidth: 380,
    height: 46,
    paddingLeft: 6,
    paddingRight: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.6)",
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.5)",
    backdropFilter: "blur(18px) saturate(140%)",
    WebkitBackdropFilter: "blur(18px) saturate(140%)",
    color: "#5E4A4C",
    cursor: "text",
    outlineColor: "#1E1214",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-within": "solid" },
  },
  searchIcon: { display: "inline-grid", placeItems: "center", width: 34, height: 34, borderRadius: 999, backgroundColor: "#FFFFFF", color: "#1E1214", flexShrink: 0 },
  input: {
    flexGrow: 1,
    minWidth: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#1E1214",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#5E4A4C" },
  },
  capsule: { display: "flex", alignItems: "center", gap: 6, marginLeft: "auto", padding: 5, borderRadius: 999, backgroundColor: "#1F1315", color: "#FFF4EE", flexShrink: 0 },
  round: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 38,
    height: 38,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "rgba(255,255,255,.08)", ":hover": "rgba(255,255,255,.14)" },
    color: "#FFF4EE",
    cursor: "pointer",
    outlineColor: "#FF7A3D",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  badge: {
    position: "absolute",
    top: -3,
    right: -3,
    display: "inline-grid",
    placeItems: "center",
    minWidth: 18,
    height: 18,
    paddingInline: 5,
    boxSizing: "border-box",
    borderRadius: 999,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#1F1315",
    backgroundColor: "#FF7A3D",
    color: "#1E1214",
    fontSize: 10,
    fontWeight: 700,
    fontVariantNumeric: "tabular-nums",
  },
  account: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 38,
    paddingLeft: 4,
    paddingRight: { default: 14, [NARROW]: 4 },
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "rgba(255,255,255,.08)", ":hover": "rgba(255,255,255,.14)" },
    color: "#FFF4EE",
    font: "inherit",
    fontSize: 14,
    cursor: "pointer",
    outlineColor: "#FF7A3D",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  avatar: { width: 30, height: 30, borderRadius: 999, objectFit: "cover", backgroundColor: "#FF7A3D", flexShrink: 0 },
  accName: { display: { default: "inline", [NARROW]: "none" }, whiteSpace: "nowrap" },
})
