"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { SidebarItem, SidebarProps } from "../_contract"

export function Sidebar({ brand, items, secondary = [], activeId, user, onSelect }: SidebarProps) {
  const button = (item: SidebarItem) => {
    const active = item.id === activeId
    return (
      <li key={item.id}>
        <button
          type="button"
          title={item.label}
          aria-current={active ? "page" : undefined}
          onClick={() => onSelect?.(item.id)}
          {...stylex.props(styles.btn, active && styles.on)}
        >
          <HugeiconsIcon icon={item.icon} size={19} strokeWidth={1.6} aria-hidden />
          <span {...stylex.props(styles.sr)}>
            {item.label}
            {item.badge ? `, ${item.badge}` : ""}
          </span>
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
      <span role="img" aria-label={brand.name} title={brand.name} {...stylex.props(styles.tile)}>
        {brand.logo ? (
          <img src={brand.logo} alt="" width={22} height={22} />
        ) : (
          <svg width={22} height={22} viewBox="0 0 24 24" fill="none" aria-hidden>
            <circle cx="6" cy="6" r="2.5" fill="#F2F4F3" opacity="0.35" />
            <circle cx="18" cy="18" r="2.5" fill="#F2F4F3" opacity="0.35" />
            <circle cx="6" cy="18" r="3.5" fill="#E97819" />
            <circle cx="18" cy="6" r="3.5" fill="#E97819" />
            <path d="M8.5 15.5C11 10 13 14 15.5 8.5" stroke="#F2F4F3" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </span>

      <nav aria-label="Main" {...stylex.props(styles.nav)}>
        <ul {...stylex.props(styles.group)}>{items.map(button)}</ul>
        {secondary.length ? <ul {...stylex.props(styles.group, styles.groupNext)}>{secondary.map(button)}</ul> : null}
      </nav>

      <img
        src={user.avatar}
        alt={`${user.name}, ${user.role}`}
        title={`${user.name}, ${user.role}`}
        width={40}
        height={40}
        {...stylex.props(styles.avatar)}
      />
    </aside>
  )
}

const styles = stylex.create({
  rail: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 28,
    width: 80,
    height: "100%",
    minHeight: 560,
    flexShrink: 0,
    paddingBlock: 16,
    overflowY: "auto",
    scrollbarWidth: "none",
    backgroundColor: "#141618",
    color: "#F2F4F3",
    fontFamily: "inherit",
  },
  tile: {
    display: "inline-grid",
    placeItems: "center",
    width: 40,
    height: 40,
    flexShrink: 0,
    borderRadius: 999,
    backgroundColor: "#081014",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.07)",
  },
  nav: { display: "grid", gap: 20, flexGrow: 1, alignContent: "start" },
  group: { display: "grid", gap: 8, margin: 0, padding: 0, listStyle: "none" },
  groupNext: { paddingTop: 20, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "rgba(255,255,255,0.05)" },
  btn: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#2A2C2E" },
    color: { default: "#99A8A3", ":hover": "#F2F4F3" },
    cursor: "pointer",
    outlineColor: "#3DDC68",
    outlineOffset: 2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  on: {
    backgroundColor: { default: "#373739", ":hover": "#373739" },
    borderTopColor: "rgba(255,255,255,0.07)",
    color: { default: "#F2F4F3", ":hover": "#F2F4F3" },
  },
  badge: {
    position: "absolute",
    top: 2,
    right: 0,
    display: "inline-grid",
    placeItems: "center",
    minWidth: 18,
    height: 18,
    paddingInline: 5,
    borderRadius: 999,
    backgroundColor: "#E65753",
    color: "#F2F4F3",
    fontSize: 10,
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#141618",
  },
  avatar: { flexShrink: 0, borderRadius: 999, objectFit: "cover", backgroundColor: "#2A2C2E" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
