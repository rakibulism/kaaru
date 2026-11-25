"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { SidebarItem, SidebarProps } from "../_contract"

/** Round icon buttons straight on the canvas, no panel; the active one is solid white. */
export function Sidebar({ brand, items, secondary = [], activeId, user, onSelect }: SidebarProps) {
  const button = (item: SidebarItem) => {
    const active = item.id === activeId
    const label = item.badge ? `${item.label}, ${item.badge} new` : item.label
    return (
      <li key={item.id} {...stylex.props(styles.slot)}>
        <button
          type="button"
          aria-label={label}
          title={item.label}
          aria-current={active ? "page" : undefined}
          onClick={() => onSelect?.(item.id)}
          {...stylex.props(styles.round, active && styles.active)}
        >
          <HugeiconsIcon icon={item.icon} size={20} strokeWidth={1.6} aria-hidden="true" />
        </button>
        {item.badge ? (
          <span aria-hidden="true" {...stylex.props(styles.badge)}>
            {item.badge > 99 ? "99+" : item.badge}
          </span>
        ) : null}
      </li>
    )
  }

  return (
    <aside {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.brand)} title={brand.name}>
        {brand.logo ? (
          <img src={brand.logo} alt="" width={26} height={26} {...stylex.props(styles.logo)} />
        ) : (
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
            <path
              d="M2 13h6.5l2-5 3.2 10 2.3-7 1.4 2H24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        <span {...stylex.props(styles.srOnly)}>{brand.name}</span>
      </div>

      <nav aria-label="Main" {...stylex.props(styles.nav)}>
        <ul {...stylex.props(styles.list)}>{items.map(button)}</ul>
      </nav>

      <div {...stylex.props(styles.foot)}>
        {secondary.length ? <ul {...stylex.props(styles.list)}>{secondary.map(button)}</ul> : null}
        <img
          src={user.avatar}
          alt={user.name}
          title={`${user.name}, ${user.role}`}
          width={44}
          height={44}
          {...stylex.props(styles.avatar)}
        />
      </div>
    </aside>
  )
}

const styles = stylex.create({
  root: {
    width: 76,
    height: "100%",
    minHeight: 560,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 24,
    paddingBlock: 20,
    paddingInline: 16,
    backgroundColor: "#dadce0",
    color: "#0f1114",
    fontFamily: "inherit",
    boxSizing: "border-box",
  },
  brand: { display: "grid", placeItems: "center", width: 44, height: 40, color: "#0f1114" },
  logo: { display: "block", borderRadius: 6 },
  srOnly: {
    position: "absolute",
    width: 1,
    height: 1,
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
  nav: { flex: 1 },
  list: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 },
  slot: { position: "relative" },
  round: {
    display: "grid",
    placeItems: "center",
    width: 44,
    height: 44,
    padding: 0,
    borderRadius: "50%",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.75)",
    backgroundColor: { default: "rgba(255,255,255,.42)", ":hover": "rgba(255,255,255,.72)" },
    backdropFilter: "blur(14px)",
    color: "#0f1114",
    cursor: "pointer",
    outlineColor: "#0f1114",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.96)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
  },
  active: {
    backgroundColor: { default: "#ffffff", ":hover": "#ffffff" },
    borderColor: "#ffffff",
  },
  badge: {
    position: "absolute",
    top: -3,
    right: -5,
    minWidth: 18,
    height: 18,
    paddingInline: 5,
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    borderRadius: 999,
    backgroundColor: "#0f1114",
    color: "#ffffff",
    fontSize: 10,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
    pointerEvents: "none",
  },
  foot: { display: "flex", flexDirection: "column", alignItems: "center", gap: 18 },
  avatar: { display: "block", borderRadius: "50%", objectFit: "cover", backgroundColor: "#eef0f1" },
})
