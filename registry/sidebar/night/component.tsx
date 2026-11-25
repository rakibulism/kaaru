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
          <span {...stylex.props(styles.rail, active && styles.railActive)} aria-hidden />
          <HugeiconsIcon icon={item.icon} size={20} strokeWidth={1.5} />
          <span {...stylex.props(styles.label)}>{item.label}</span>
          {item.badge ? <span {...stylex.props(styles.badge, active && styles.badgeActive)}>{item.badge}</span> : null}
        </button>
      </li>
    )
  }

  return (
    <aside {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.brand)}>
        {brand.logo ? <img src={brand.logo} alt="" width={24} height={24} /> : null}
        <span>{brand.name}</span>
      </div>

      <nav aria-label="Main" {...stylex.props(styles.nav)}>
        <p {...stylex.props(styles.section)}>Workspace</p>
        <ul {...stylex.props(styles.list, styles.mainList)}>{items.map(row)}</ul>
      </nav>

      <div {...stylex.props(styles.foot)}>
        {secondary.length ? <ul {...stylex.props(styles.list)}>{secondary.map(row)}</ul> : null}
        <div {...stylex.props(styles.user)}>
          <img src={user.avatar} alt="" width={36} height={36} {...stylex.props(styles.avatar)} />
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
    width: { default: 264, [MOBILE]: "100%" },
    height: { default: "100%", [MOBILE]: "auto" },
    minHeight: { default: 620, [MOBILE]: 0 },
    display: "flex",
    flexDirection: "column",
    gap: 28,
    padding: { default: "24px 16px", [MOBILE]: 0 },
    backgroundColor: "#111214",
    color: "#ececee",
    fontFamily: "inherit",
    position: { default: "relative", [MOBILE]: "fixed" },
    insetInline: { default: null, [MOBILE]: 0 },
    bottom: { default: null, [MOBILE]: 0 },
    zIndex: { default: null, [MOBILE]: 20 },
  },
  brand: {
    display: { default: "flex", [MOBILE]: "none" },
    alignItems: "center",
    gap: 10,
    paddingInline: 12,
    fontSize: 20,
    fontWeight: 400,
    letterSpacing: "-0.02em",
  },
  nav: { flex: 1, display: "flex", flexDirection: "column", gap: 8 },
  section: {
    display: { default: "block", [MOBILE]: "none" },
    margin: 0,
    paddingInline: 12,
    fontSize: 11,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#6c6f77",
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 2 },
  mainList: {
    flexDirection: { default: "column", [MOBILE]: "row" },
    justifyContent: { default: null, [MOBILE]: "space-around" },
    paddingBottom: { default: 0, [MOBILE]: "env(safe-area-inset-bottom)" },
    backgroundColor: { default: null, [MOBILE]: "#111214" },
    borderTopWidth: { default: 0, [MOBILE]: 1 },
    borderTopStyle: "solid",
    borderTopColor: "#26282c",
  },
  item: {
    position: "relative",
    width: "100%",
    display: "flex",
    flexDirection: { default: "row", [MOBILE]: "column" },
    alignItems: "center",
    gap: { default: 12, [MOBILE]: 4 },
    height: { default: 44, [MOBILE]: 58 },
    paddingInline: { default: 12, [MOBILE]: 4 },
    borderWidth: 0,
    borderRadius: 12,
    backgroundColor: { default: "transparent", ":hover": "#1a1b1f" },
    color: "#8d9098",
    font: "inherit",
    fontSize: { default: 14, [MOBILE]: 10 },
    textAlign: "start",
    cursor: "pointer",
    outlineColor: "#9db4ff",
    transitionProperty: "background-color, color",
    transitionDuration: "160ms",
  },
  itemActive: { backgroundColor: { default: "#1c1e24", [MOBILE]: "transparent" }, color: "#ffffff" },
  rail: {
    display: { default: "block", [MOBILE]: "none" },
    position: "absolute",
    left: -16,
    top: 12,
    bottom: 12,
    width: 2,
    borderRadius: 2,
    backgroundColor: "transparent",
  },
  railActive: { backgroundColor: "#9db4ff" },
  label: { flex: { default: 1, [MOBILE]: "none" }, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  badge: {
    display: { default: "inline-flex", [MOBILE]: "none" },
    minWidth: 22,
    height: 20,
    paddingInline: 6,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "#1f2126",
    color: "#a9acb4",
    fontSize: 11,
    fontVariantNumeric: "tabular-nums",
  },
  badgeActive: { backgroundColor: "#9db4ff", color: "#0d1020" },
  foot: { display: { default: "flex", [MOBILE]: "none" }, flexDirection: "column", gap: 16 },
  user: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#26282c",
  },
  avatar: { borderRadius: "50%", backgroundColor: "#e9ecf5", flexShrink: 0 },
  userText: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0 },
  userName: { fontSize: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  userRole: { fontSize: 12, color: "#8d9098" },
})
