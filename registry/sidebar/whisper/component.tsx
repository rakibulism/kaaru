"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { SidebarItem, SidebarProps } from "../_contract"

export function Sidebar({ brand, items, secondary = [], activeId, user, onSelect }: SidebarProps) {
  const row = (item: SidebarItem) => {
    const active = item.id === activeId
    const name = item.badge ? `${item.label}, ${item.badge} new` : item.label
    return (
      <li key={item.id}>
        <button
          type="button"
          aria-label={name}
          aria-current={active ? "page" : undefined}
          onClick={() => onSelect?.(item.id)}
          {...stylex.props(stylex.defaultMarker(), styles.item, active && styles.itemOn)}
        >
          <HugeiconsIcon icon={item.icon} size={20} strokeWidth={1.6} aria-hidden />
          {active ? <span aria-hidden {...stylex.props(styles.ember)} /> : null}
          {item.badge && !active ? (
            <span aria-hidden {...stylex.props(styles.badge)}>
              {item.badge > 99 ? "99+" : item.badge}
            </span>
          ) : null}
          <span aria-hidden {...stylex.props(styles.tip)}>{item.label}</span>
        </button>
      </li>
    )
  }

  return (
    <aside {...stylex.props(styles.rail)}>
      <span title={brand.name} {...stylex.props(styles.logo)}>
        {brand.logo ? <img src={brand.logo} alt="" width={24} height={24} /> : <span aria-hidden {...stylex.props(styles.mark)} />}
        <span {...stylex.props(styles.sr)}>{brand.name}</span>
      </span>

      <nav aria-label="Main">
        <ul {...stylex.props(styles.list)}>{items.map(row)}</ul>
      </nav>

      <div {...stylex.props(styles.foot)}>
        {secondary.length ? (
          <ul aria-label="Account" {...stylex.props(styles.list)}>
            {secondary.map(row)}
          </ul>
        ) : null}
        <span tabIndex={0} aria-label={`${user.name}, ${user.role}`} {...stylex.props(stylex.defaultMarker(), styles.user)}>
          <img src={user.avatar} alt="" width={36} height={36} {...stylex.props(styles.avatar)} />
          <span aria-hidden {...stylex.props(styles.tip)}>
            {user.name} · {user.role}
          </span>
        </span>
      </div>
    </aside>
  )
}


const styles = stylex.create({
  rail: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 22,
    width: 76,
    height: "100%",
    minHeight: 560,
    flexShrink: 0,
    paddingBlock: 16,
    backgroundColor: "#E8E9EF",
    color: "#15142A",
    fontFamily: "inherit",
  },
  logo: {
    position: "relative",
    display: "grid",
    placeItems: "center",
    width: 44,
    height: 44,
    flexShrink: 0,
    borderRadius: 14,
    backgroundColor: "#17162B",
    color: "#FFFFFF",
  },
  mark: { width: 12, height: 12, borderRadius: 999, backgroundColor: "#2F7CF6" },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 6, justifyItems: "center" },
  item: {
    position: "relative",
    display: "grid",
    placeItems: "center",
    width: 44,
    height: 44,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    color: "#3E3D52",
    backgroundColor: { default: "transparent", ":hover": "rgba(255,255,255,.7)" },
    font: "inherit",
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
    outlineColor: "#1E63E0",
    outlineOffset: 2,
  },
  itemOn: { backgroundColor: { default: "#17162B", ":hover": "#17162B" }, color: "#FFFFFF" },
  /* The accent dot on the current item's shoulder, ringed in the canvas color. */
  ember: {
    position: "absolute",
    top: 2,
    right: 2,
    width: 9,
    height: 9,
    borderRadius: 999,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#E8E9EF",
    backgroundColor: "#2F7CF6",
    boxSizing: "content-box",
  },
  badge: {
    position: "absolute",
    top: 0,
    right: -2,
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    borderRadius: 999,
    backgroundColor: "#2F7CF6",
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: 500,
    lineHeight: "16px",
    textAlign: "center",
    fontVariantNumeric: "tabular-nums",
    boxSizing: "border-box",
  },
  tip: {
    position: "absolute",
    left: "calc(100% + 10px)",
    top: "50%",
    zIndex: 70,
    paddingBlock: 6,
    paddingInline: 12,
    borderRadius: 999,
    backgroundColor: "#17162B",
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: 450,
    whiteSpace: "nowrap",
    pointerEvents: "none",
    opacity: { default: 0, [stylex.when.ancestor(":hover")]: 1, [stylex.when.ancestor(":focus-visible")]: 1 },
    transform: { default: "translate(-4px, -50%)", [stylex.when.ancestor(":hover")]: "translate(0, -50%)", [stylex.when.ancestor(":focus-visible")]: "translate(0, -50%)" },
    transitionProperty: "opacity, transform",
    transitionDuration: "140ms",
  },
  foot: { marginTop: "auto", display: "grid", gap: 14, justifyItems: "center" },
  user: { position: "relative", display: "grid", placeItems: "center", borderRadius: 999, outlineColor: "#1E63E0", outlineOffset: 2 },
  avatar: { display: "block", width: 36, height: 36, borderRadius: 999, objectFit: "cover", backgroundColor: "#FFFFFF" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
