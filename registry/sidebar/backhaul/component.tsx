"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { MoreHorizontalIcon } from "@hugeicons/core-free-icons"

import type { SidebarItem, SidebarProps } from "../_contract"

/** Pale-gray canvas sidebar: soft-cornered rows, the live one an ink block, pink count pills, a hairline above the admin. */
export function Sidebar({ brand, items, secondary = [], activeId, user, onSelect }: SidebarProps) {
  const row = (item: SidebarItem) => {
    const active = item.id === activeId
    return (
      <li key={item.id}>
        <button
          type="button"
          aria-current={active ? "page" : undefined}
          onClick={() => onSelect?.(item.id)}
          {...stylex.props(styles.item, active && styles.on)}
        >
          <HugeiconsIcon icon={item.icon} size={18} strokeWidth={1.6} aria-hidden />
          <span {...stylex.props(styles.label)}>{item.label}</span>
          {item.badge ? <span {...stylex.props(styles.badge)}>{item.badge}</span> : null}
        </button>
      </li>
    )
  }

  return (
    <aside {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.brand)}>
        {brand.logo ? <img src={brand.logo} alt="" width={26} height={26} {...stylex.props(styles.logo)} /> : null}
        <span {...stylex.props(styles.brandName)}>{brand.name}</span>
      </div>
      <nav aria-label="Main" {...stylex.props(styles.nav)}>
        <ul {...stylex.props(styles.list)}>{items.map(row)}</ul>
      </nav>
      <div {...stylex.props(styles.foot)}>
        {secondary.length ? <ul {...stylex.props(styles.list)}>{secondary.map(row)}</ul> : null}
        <div {...stylex.props(styles.me)}>
          <img src={user.avatar} alt="" width={36} height={36} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.meText)}>
            <span {...stylex.props(styles.meName)}>{user.name}</span>
            <span {...stylex.props(styles.meRole)}>{user.role}</span>
          </span>
          <button type="button" aria-label="Account menu" title="Account menu" {...stylex.props(styles.meMore)}>
            <HugeiconsIcon icon={MoreHorizontalIcon} size={16} strokeWidth={1.6} aria-hidden />
          </button>
        </div>
      </div>
    </aside>
  )
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    width: 256,
    maxWidth: "100%",
    height: "100%",
    minHeight: 560,
    display: "flex",
    flexDirection: "column",
    gap: 18,
    paddingBlock: 24,
    paddingInline: 18,
    overflowY: "auto",
    backgroundColor: "#EFEFF1",
    color: "#0C0C0E",
    fontFamily: "inherit",
  },
  brand: { display: "flex", alignItems: "center", gap: 10, height: 40, paddingInline: 6 },
  logo: { borderRadius: 8, flexShrink: 0 },
  brandName: { fontSize: 17, fontWeight: 600, letterSpacing: "-0.02em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  nav: { flexGrow: 1, minHeight: 0 },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 2 },
  item: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    height: 40,
    paddingInline: 12,
    borderWidth: 0,
    borderRadius: 12,
    backgroundColor: { default: "transparent", ":hover": "#E4E4E8" },
    color: "rgba(12,12,14,.78)",
    font: "inherit",
    fontSize: 14,
    textAlign: "start",
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "160ms",
    outlineColor: "#1754EA",
    outlineOffset: 2,
  },
  on: { backgroundColor: { default: "#0C0C0E", ":hover": "#0C0C0E" }, color: "#FFFFFF", fontWeight: 500 },
  label: { flexGrow: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" },
  badge: {
    boxSizing: "border-box",
    display: "inline-grid",
    placeItems: "center",
    minWidth: 20,
    height: 20,
    paddingInline: 6,
    borderRadius: 999,
    backgroundColor: "#D6336C",
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: 600,
    fontVariantNumeric: "tabular-nums",
  },
  foot: { display: "grid", gap: 14 },
  me: { display: "flex", alignItems: "center", gap: 10, paddingTop: 14, paddingInline: 4, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "#E6E6EA" },
  avatar: { width: 36, height: 36, flexShrink: 0, borderRadius: 999, objectFit: "cover", backgroundColor: "#EBFE64" },
  meText: { display: "grid", gap: 1, minWidth: 0, flexGrow: 1 },
  meName: { fontSize: 14, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  meRole: { fontSize: 12, color: "#66666C", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  meMore: {
    display: "inline-grid",
    placeItems: "center",
    width: 28,
    height: 28,
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#E4E4E8" },
    color: "#66666C",
    cursor: "pointer",
  },
})
