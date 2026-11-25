"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { SidebarItem, SidebarProps } from "../_contract"

/** Nav straight on a warm canvas, no panel: muted rows, the live one a black pill, counts as square yellow tags. */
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
        {brand.logo ? (
          <img src={brand.logo} alt="" width={24} height={24} {...stylex.props(styles.logo)} />
        ) : (
          <span aria-hidden {...stylex.props(styles.mark)} />
        )}
        <span {...stylex.props(styles.brandName)}>{brand.name}</span>
      </div>
      <nav aria-label="Main" {...stylex.props(styles.nav)}>
        <ul {...stylex.props(styles.list)}>{items.map(row)}</ul>
      </nav>
      <div {...stylex.props(styles.foot)}>
        {secondary.length ? <ul {...stylex.props(styles.list)}>{secondary.map(row)}</ul> : null}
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
    width: 240,
    maxWidth: "100%",
    height: "100%",
    minHeight: 560,
    display: "flex",
    flexDirection: "column",
    gap: 28,
    paddingBlock: 22,
    paddingInline: 18,
    backgroundColor: "#EEEEEB",
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  brand: { display: "flex", alignItems: "center", gap: 10, height: 40, paddingInline: 8 },
  logo: { borderRadius: 6, flexShrink: 0 },
  mark: { width: 24, height: 24, flexShrink: 0, borderRadius: 6, backgroundColor: "#F1F42B", outlineWidth: 1, outlineStyle: "solid", outlineColor: "#0A0A0A", outlineOffset: -1 },
  brandName: { fontSize: 18, fontWeight: 500, letterSpacing: "-0.02em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  nav: { flexGrow: 1, minHeight: 0 },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 2 },
  item: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    height: 40,
    paddingInline: 14,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#E3E3DE" },
    color: "#62625C",
    font: "inherit",
    fontSize: 15,
    textAlign: "start",
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
    outlineOffset: 2,
  },
  on: { backgroundColor: { default: "#0A0A0A", ":hover": "#0A0A0A" }, color: "#FFFFFF" },
  label: { flexGrow: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    height: 22,
    paddingInline: 6,
    borderRadius: 3,
    backgroundColor: "#F1F42B",
    color: "#0A0A0A",
    fontSize: 12,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
  },
  foot: { display: "grid", gap: 16 },
  user: { display: "flex", alignItems: "center", gap: 10, paddingInline: 6 },
  avatar: { width: 40, height: 40, borderRadius: 12, objectFit: "cover", backgroundColor: "#F1F42B", flexShrink: 0 },
  who: { display: "grid", minWidth: 0, fontSize: 14, lineHeight: 1.25 },
  name: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  role: { fontSize: 12, color: "#62625C" },
})
