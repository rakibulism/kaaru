"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { SidebarItem, SidebarProps } from "../_contract"

/** Pill-row sidebar on a cool gray canvas: the active row is an ink pill with a lime lamp. */
export function Sidebar({ brand, items, secondary = [], activeId, user, onSelect }: SidebarProps) {
  const row = (item: SidebarItem) => {
    const active = item.id === activeId
    return (
      <li key={item.id}>
        <button
          type="button"
          aria-current={active ? "page" : undefined}
          onClick={() => onSelect?.(item.id)}
          {...stylex.props(styles.item, active ? styles.itemOn : styles.itemOff)}
        >
          <HugeiconsIcon icon={item.icon} size={18} strokeWidth={1.6} aria-hidden />
          <span {...stylex.props(styles.itemLabel)}>{item.label}</span>
          {item.badge ? <span {...stylex.props(styles.badge, active && styles.badgeOn)}>{item.badge}</span> : null}
          {active ? <span aria-hidden {...stylex.props(styles.onDot)} /> : null}
        </button>
      </li>
    )
  }

  return (
    <aside aria-label="Product" {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.brand)}>
        {brand.logo ? <img src={brand.logo} alt="" width={26} height={26} {...stylex.props(styles.logo)} /> : null}
        <span>{brand.name}</span>
      </div>
      <nav aria-label="Main" {...stylex.props(styles.nav)}>
        <ul {...stylex.props(styles.list)}>{items.map(row)}</ul>
      </nav>
      {secondary.length ? <ul {...stylex.props(styles.list, styles.foot)}>{secondary.map(row)}</ul> : null}
      <div {...stylex.props(styles.user)}>
        <img src={user.avatar} alt="" width={42} height={42} {...stylex.props(styles.avatar)} />
        <span {...stylex.props(styles.userText)}>
          <span {...stylex.props(styles.userName)}>{user.name}</span>
          <span {...stylex.props(styles.userRole)}>{user.role}</span>
        </span>
      </div>
    </aside>
  )
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    width: 248,
    maxWidth: "100%",
    height: "100%",
    minHeight: 560,
    display: "flex",
    flexDirection: "column",
    gap: 20,
    paddingBlock: 24,
    paddingInline: 16,
    backgroundColor: "#E3E4E6",
    color: "#111214",
    fontFamily: "inherit",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    paddingInline: 10,
    paddingBlock: 4,
    fontSize: 20,
    fontWeight: 800,
    letterSpacing: "-0.03em",
    color: "#111214",
  },
  logo: { display: "block", borderRadius: 8 },
  nav: { flexGrow: 1 },
  list: { display: "grid", gap: 4, margin: 0, padding: 0, listStyle: "none" },
  foot: { paddingTop: 12, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "#DCDDE0" },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    height: 44,
    paddingInline: 14,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 14.5,
    fontWeight: 600,
    textAlign: "start",
    cursor: "pointer",
    outlineColor: "#111214",
    outlineOffset: 2,
    transitionProperty: "background-color, color",
    transitionDuration: "160ms",
  },
  itemOn: { backgroundColor: "#111214", color: "#FFFFFF" },
  itemOff: { color: "#5D5F66", backgroundColor: { default: "transparent", ":hover": "rgba(250,250,250,.6)" } },
  itemLabel: { flexGrow: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    height: 22,
    paddingInline: 8,
    borderRadius: 999,
    backgroundColor: "#FAFAFA",
    color: "#111214",
    fontSize: 11.5,
    fontWeight: 700,
    fontVariantNumeric: "tabular-nums",
  },
  badgeOn: { backgroundColor: "#2A2C31", color: "#FFFFFF" },
  onDot: { width: 8, height: 8, flexShrink: 0, borderRadius: "50%", backgroundColor: "#E4F24A" },
  user: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    paddingTop: 16,
    paddingInline: 10,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#DCDDE0",
  },
  avatar: { flexShrink: 0, width: 42, height: 42, borderRadius: "50%", objectFit: "cover", backgroundColor: "#F0F0F1" },
  userText: { display: "grid", minWidth: 0 },
  userName: { fontSize: 14, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  userRole: { fontSize: 12.5, color: "#5D5F66" },
})
