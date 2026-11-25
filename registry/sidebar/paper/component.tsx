"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { SidebarItem, SidebarProps } from "../_contract"

const MOBILE = "@media (max-width: 767px)"

export function Sidebar({ brand, items, secondary = [], activeId, user, onSelect }: SidebarProps) {
  const row = (item: SidebarItem) => {
    const active = item.id === activeId
    return (
      <li key={item.id}>
        <button
          type="button"
          aria-current={active ? "page" : undefined}
          onClick={() => onSelect?.(item.id)}
          {...stylex.props(styles.item, active && styles.itemActive)}
        >
          <HugeiconsIcon icon={item.icon} size={18} strokeWidth={1.6} {...stylex.props(styles.icon, active && styles.iconActive)} />
          <span {...stylex.props(styles.label)}>{item.label}</span>
          {item.badge ? <span {...stylex.props(styles.badge)}>{item.badge}</span> : null}
        </button>
      </li>
    )
  }

  return (
    <aside {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.brand)}>
        {brand.logo ? <img src={brand.logo} alt="" width={20} height={20} /> : null}
        <span>{brand.name}</span>
      </div>

      <nav aria-label="Main" {...stylex.props(styles.nav)}>
        <ul {...stylex.props(styles.list, styles.mainList)}>{items.map(row)}</ul>
      </nav>

      <div {...stylex.props(styles.foot)}>
        {secondary.length ? <ul {...stylex.props(styles.list)}>{secondary.map(row)}</ul> : null}
        <div {...stylex.props(styles.user)}>
          <img src={user.avatar} alt="" width={28} height={28} {...stylex.props(styles.avatar)} />
          <div {...stylex.props(styles.userText)}>
            <span {...stylex.props(styles.userName)}>{user.name}</span>
            <span {...stylex.props(styles.userRole)}>{user.role}</span>
          </div>
        </div>
      </div>
    </aside>
  )
}

const styles = stylex.create({
  root: {
    width: { default: 232, [MOBILE]: "100%" },
    height: { default: "100%", [MOBILE]: "auto" },
    minHeight: { default: 560, [MOBILE]: 0 },
    display: "flex",
    flexDirection: "column",
    gap: 20,
    padding: { default: "16px 12px", [MOBILE]: 0 },
    backgroundColor: "#fbfaf7",
    borderRightWidth: { default: 1, [MOBILE]: 0 },
    borderRightStyle: "solid",
    borderRightColor: "#e7e3dc",
    color: "#1b1a18",
    fontFamily: "inherit",
    fontSize: 13,
    position: { default: "relative", [MOBILE]: "fixed" },
    insetInline: { default: null, [MOBILE]: 0 },
    bottom: { default: null, [MOBILE]: 0 },
    zIndex: { default: null, [MOBILE]: 20 },
  },
  brand: {
    display: { default: "flex", [MOBILE]: "none" },
    alignItems: "center",
    gap: 8,
    paddingInline: 8,
    height: 32,
    fontSize: 15,
    fontWeight: 600,
    letterSpacing: "-0.01em",
  },
  nav: { flex: 1 },
  list: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 1 },
  mainList: {
    flexDirection: { default: "column", [MOBILE]: "row" },
    justifyContent: { default: null, [MOBILE]: "space-around" },
    paddingBottom: { default: 0, [MOBILE]: "env(safe-area-inset-bottom)" },
    borderTopWidth: { default: 0, [MOBILE]: 1 },
    borderTopStyle: "solid",
    borderTopColor: "#e7e3dc",
    backgroundColor: { default: null, [MOBILE]: "#fbfaf7" },
  },
  item: {
    width: "100%",
    display: "flex",
    flexDirection: { default: "row", [MOBILE]: "column" },
    alignItems: "center",
    gap: { default: 10, [MOBILE]: 3 },
    height: { default: 32, [MOBILE]: 54 },
    paddingInline: { default: 8, [MOBILE]: 4 },
    borderWidth: 0,
    borderRadius: 6,
    backgroundColor: { default: "transparent", ":hover": "#f1eee8" },
    color: "#5d5952",
    font: "inherit",
    fontSize: { default: 13, [MOBILE]: 10 },
    textAlign: "start",
    cursor: "pointer",
    outlineOffset: -2,
    transitionProperty: "background-color, color",
    transitionDuration: "120ms",
  },
  itemActive: { backgroundColor: { default: "#efebe4", [MOBILE]: "transparent" }, color: "#1b1a18", fontWeight: 500 },
  icon: { flexShrink: 0, color: "#8a857d" },
  iconActive: { color: "#1b1a18" },
  label: { flex: { default: 1, [MOBILE]: "none" }, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  badge: {
    display: { default: "inline", [MOBILE]: "none" },
    fontSize: 11,
    color: "#8a857d",
    fontVariantNumeric: "tabular-nums",
  },
  foot: { display: { default: "flex", [MOBILE]: "none" }, flexDirection: "column", gap: 12 },
  user: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    paddingTop: 12,
    paddingInline: 8,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#e7e3dc",
  },
  avatar: { borderRadius: "50%", backgroundColor: "#ece8e1", flexShrink: 0 },
  userText: { display: "flex", flexDirection: "column", minWidth: 0 },
  userName: { fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  userRole: { fontSize: 11, color: "#8a857d" },
})
