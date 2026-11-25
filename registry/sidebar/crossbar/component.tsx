"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { SidebarItem, SidebarProps } from "../_contract"

/** A slim charcoal rail of outlined circles. Labels live in the tooltip and the accessible name. */
export function Sidebar({ brand, items, secondary = [], activeId, user, onSelect }: SidebarProps) {
  const circle = (item: SidebarItem) => {
    const active = item.id === activeId
    return (
      <li key={item.id} {...stylex.props(styles.li)}>
        <button
          type="button"
          title={item.label}
          aria-label={item.badge ? `${item.label}, ${item.badge} new` : item.label}
          aria-current={active ? "page" : undefined}
          onClick={() => onSelect?.(item.id)}
          {...stylex.props(styles.circle, active && styles.on)}
        >
          <HugeiconsIcon icon={item.icon} size={18} strokeWidth={1.6} aria-hidden />
          {item.badge ? (
            <span aria-hidden {...stylex.props(styles.badge)}>
              {item.badge > 99 ? "99+" : item.badge}
            </span>
          ) : null}
        </button>
      </li>
    )
  }

  return (
    <aside {...stylex.props(styles.rail)}>
      <span title={brand.name} {...stylex.props(styles.mark)}>
        {brand.logo ? (
          <img src={brand.logo} alt={brand.name} width={30} height={30} />
        ) : (
          <span aria-label={brand.name} {...stylex.props(styles.monogram)}>
            {brand.name.slice(0, 1)}
          </span>
        )}
      </span>

      <nav aria-label="Main" {...stylex.props(styles.nav)}>
        <ul {...stylex.props(styles.list)}>{items.map(circle)}</ul>
      </nav>

      <div {...stylex.props(styles.foot)}>
        {secondary.length ? <ul {...stylex.props(styles.list)}>{secondary.map(circle)}</ul> : null}
        <img src={user.avatar} alt={`${user.name}, ${user.role}`} title={`${user.name} · ${user.role}`} width={44} height={44} {...stylex.props(styles.avatar)} />
      </div>
    </aside>
  )
}

const styles = stylex.create({
  rail: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 28,
    width: 84,
    height: "100%",
    minHeight: 560,
    paddingBlock: 24,
    backgroundColor: "#161616",
    color: "#E6E6E6",
    fontFamily: "inherit",
  },
  mark: { display: "inline-grid", placeItems: "center", width: 44, height: 44, color: "#E6E6E6" },
  monogram: {
    display: "inline-grid",
    placeItems: "center",
    width: 30,
    height: 30,
    borderRadius: 999,
    backgroundColor: "#FF5401",
    color: "#161616",
    fontSize: 15,
    fontWeight: 600,
  },
  nav: { display: "flex", flexGrow: 1 },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 10 },
  li: { position: "relative" },
  circle: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: "#2E2E2E", ":hover": "#4A4A4A" },
    borderRadius: 999,
    backgroundColor: { default: "rgba(22,22,22,.72)", ":hover": "#2D2D2D" },
    color: { default: "#9A9A9A", ":hover": "#E6E6E6" },
    cursor: "pointer",
    outlineColor: "#E6E6E6",
    outlineOffset: 2,
    transitionProperty: "background-color, color, border-color",
    transitionDuration: "140ms",
  },
  on: {
    borderColor: { default: "#A1A1A1", ":hover": "#A1A1A1" },
    backgroundColor: { default: "#A1A1A1", ":hover": "#A1A1A1" },
    color: { default: "#161616", ":hover": "#161616" },
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -6,
    minWidth: 18,
    height: 18,
    paddingInline: 5,
    boxSizing: "border-box",
    display: "inline-grid",
    placeItems: "center",
    borderRadius: 999,
    backgroundColor: "#FF5401",
    color: "#161616",
    fontSize: 10,
    fontWeight: 600,
    fontVariantNumeric: "tabular-nums",
  },
  foot: { display: "grid", justifyItems: "center", gap: 10, marginTop: "auto" },
  avatar: { width: 44, height: 44, borderRadius: 999, objectFit: "cover", backgroundColor: "#2D2D2D" },
})
