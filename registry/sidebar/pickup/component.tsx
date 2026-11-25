"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { SidebarItem, SidebarProps } from "../_contract"

/** No panel: a 100px rail straight on the warm canvas. Round-square icon tiles over small labels; the current tile goes solid. */
export function Sidebar({ brand, items, secondary = [], activeId, user, onSelect }: SidebarProps) {
  const row = (n: SidebarItem) => {
    const on = n.id === activeId
    return (
      <li key={n.id}>
        <button
          type="button"
          aria-current={on ? "page" : undefined}
          aria-label={n.badge ? `${n.label}, ${n.badge} new` : undefined}
          onClick={() => onSelect?.(n.id)}
          {...stylex.props(styles.item)}
        >
          <span {...stylex.props(styles.tile, on && styles.tileOn)}>
            <HugeiconsIcon icon={n.icon} size={20} strokeWidth={1.6} aria-hidden />
            {n.badge ? (
              <span aria-hidden {...stylex.props(styles.badge)}>
                {n.badge > 99 ? "99+" : n.badge}
              </span>
            ) : null}
          </span>
          <span {...stylex.props(styles.label)}>{n.label}</span>
        </button>
      </li>
    )
  }

  return (
    <nav aria-label="Main" {...stylex.props(styles.rail)}>
      <span title={brand.name} {...stylex.props(styles.brand)}>
        {brand.logo ? (
          <img src={brand.logo} alt={brand.name} width={40} height={40} {...stylex.props(styles.logo)} />
        ) : (
          <span role="img" aria-label={brand.name} {...stylex.props(styles.mark)}>
            {brand.name.slice(0, 1)}
          </span>
        )}
      </span>
      <ul {...stylex.props(styles.list)}>{items.map(row)}</ul>
      <div {...stylex.props(styles.foot)}>
        {secondary.length ? <ul {...stylex.props(styles.list)}>{secondary.map(row)}</ul> : null}
        <span title={`${user.name} · ${user.role}`} {...stylex.props(styles.me)}>
          <img src={user.avatar} alt={`${user.name}, ${user.role}`} width={40} height={40} {...stylex.props(styles.avatar)} />
          <span aria-hidden {...stylex.props(styles.dot)} />
        </span>
      </div>
    </nav>
  )
}

const styles = stylex.create({
  rail: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 14,
    width: 100,
    height: "100%",
    minHeight: 560,
    paddingBlock: 20,
    overflowY: "auto",
    scrollbarWidth: "none",
    backgroundColor: "#F4F1EC",
    color: "#1F201D",
    fontFamily: "inherit",
  },
  brand: { display: "grid", placeItems: "center" },
  logo: { display: "block", borderRadius: 12 },
  mark: {
    display: "grid",
    placeItems: "center",
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#FF6A13",
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: 500,
  },
  list: { listStyle: "none", margin: 0, marginTop: 6, padding: 0, display: "grid", gap: 6 },
  item: {
    display: "grid",
    justifyItems: "center",
    gap: 4,
    width: 90,
    paddingBlock: 6,
    paddingInline: 0,
    borderWidth: 0,
    borderRadius: 12,
    backgroundColor: "transparent",
    color: "#1F201D",
    font: "inherit",
    cursor: "pointer",
    outlineColor: "#CC4808",
    outlineOffset: -2,
  },
  tile: {
    position: "relative",
    display: "grid",
    placeItems: "center",
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: { default: "transparent", ":hover": "rgba(255,255,255,.62)" },
    transitionProperty: "background-color, color",
    transitionDuration: "160ms",
  },
  tileOn: { backgroundColor: { default: "#F4F4F2", ":hover": "#F4F4F2" }, color: "#CC4808" },
  badge: {
    position: "absolute",
    top: -2,
    right: -4,
    minWidth: 18,
    height: 18,
    paddingInline: 5,
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    borderRadius: 999,
    backgroundColor: "#FF6A13",
    color: "#1F201D",
    fontSize: 10,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
  },
  label: { fontSize: 11 },
  foot: { marginTop: "auto", display: "grid", justifyItems: "center", gap: 10 },
  me: { position: "relative", display: "inline-flex" },
  avatar: { display: "block", width: 40, height: 40, borderRadius: 999, objectFit: "cover", backgroundColor: "#EAEAE7" },
  dot: {
    position: "absolute",
    right: -1,
    bottom: -1,
    width: 10,
    height: 10,
    boxSizing: "border-box",
    borderRadius: 999,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#F4F1EC",
    backgroundColor: "#FF6A13",
  },
})
