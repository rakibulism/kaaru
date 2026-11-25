"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { SidebarItem, SidebarProps } from "../_contract"

export function Sidebar({ brand, items, secondary = [], activeId, user, onSelect }: SidebarProps) {
  const row = (item: SidebarItem) => {
    const active = item.id === activeId
    return (
      <li key={item.id}>
        <button
          type="button"
          aria-current={active ? "page" : undefined}
          onClick={() => onSelect?.(item.id)}
          {...stylex.props(styles.item, active && styles.itemOn)}
        >
          <HugeiconsIcon icon={item.icon} size={16} strokeWidth={1.6} aria-hidden />
          <span {...stylex.props(styles.label)}>{item.label}</span>
          {item.badge ? <span {...stylex.props(styles.badge, active && styles.badgeOn)}>{item.badge}</span> : null}
        </button>
      </li>
    )
  }

  return (
    <aside {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.brand)}>
        {brand.logo ? <img src={brand.logo} alt="" width={28} height={28} {...stylex.props(styles.logo)} /> : null}
        <span {...stylex.props(styles.brandName)}>{brand.name}</span>
      </div>

      <nav aria-label="Main" {...stylex.props(styles.nav)}>
        <ul {...stylex.props(styles.group)}>{items.map(row)}</ul>
      </nav>

      <div {...stylex.props(styles.foot)}>
        {secondary.length ? <ul {...stylex.props(styles.group)}>{secondary.map(row)}</ul> : null}
        <div {...stylex.props(styles.user)}>
          <img src={user.avatar} alt="" width={40} height={40} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.who)}>
            <span {...stylex.props(styles.name)}>{user.name}</span>
            <span {...stylex.props(styles.role)}>{user.role}</span>
          </span>
        </div>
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
    paddingBlock: 20,
    paddingInline: 16,
    backgroundColor: "#F6F6F6",
    color: "#0A0A0A",
    fontFamily: "inherit",
    fontSize: 14,
  },
  brand: { display: "flex", alignItems: "center", gap: 10, height: 40, paddingInline: 6 },
  logo: { borderRadius: 999, flexShrink: 0 },
  brandName: { fontSize: 18, fontWeight: 500, letterSpacing: "-0.02em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  nav: { flexGrow: 1, minHeight: 0 },
  group: {
    listStyle: "none",
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: 2,
    padding: 4,
    borderRadius: 22,
    backgroundColor: "#E9E9E9",
  },
  item: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: "100%",
    height: 36,
    paddingInline: 13,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#E2E2E2" },
    color: "#0A0A0A",
    font: "inherit",
    fontSize: 13,
    textAlign: "start",
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
    outlineOffset: 2,
  },
  itemOn: { backgroundColor: { default: "#0A0A0A", ":hover": "#0A0A0A" }, color: "#FFFFFF", fontWeight: 500 },
  label: { flexGrow: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" },
  badge: {
    minWidth: 20,
    height: 20,
    paddingInline: 6,
    boxSizing: "border-box",
    display: "inline-grid",
    placeItems: "center",
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#0A0A0A",
    fontSize: 11,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
  },
  badgeOn: { backgroundColor: "#76FB91", color: "#0A0A0A" },
  foot: { display: "flex", flexDirection: "column", gap: 14 },
  user: { display: "flex", alignItems: "center", gap: 10, paddingInline: 4 },
  avatar: { width: 40, height: 40, borderRadius: 999, objectFit: "cover", backgroundColor: "#0A0A0A", flexShrink: 0 },
  who: { display: "grid", minWidth: 0, lineHeight: 1.2 },
  name: { fontSize: 14, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  role: { fontSize: 12, fontWeight: 300, color: "#5A5A5A" },
})
