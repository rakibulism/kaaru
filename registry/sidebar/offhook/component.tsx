"use client"

import { useState, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Call02Icon } from "@hugeicons/core-free-icons"

import type { SidebarItem, SidebarProps } from "../_contract"

/**
 * An always-collapsed icon rail on the warm canvas: one 48px circle per item, the current one an
 * ink pill with the red "line in use" lamp on its shoulder. Names show in a tooltip pill on hover
 * or focus and stay in the accessibility tree.
 */
export function Sidebar({ brand, items, secondary = [], activeId, user, onSelect }: SidebarProps) {
  const row = (item: SidebarItem) => {
    const active = item.id === activeId
    return (
      <li key={item.id}>
        <Tip label={item.badge ? `${item.label} · ${item.badge}` : item.label}>
          <button
            type="button"
            aria-current={active ? "page" : undefined}
            aria-label={item.badge ? `${item.label}, ${item.badge}` : item.label}
            onClick={() => onSelect?.(item.id)}
            {...stylex.props(styles.item, active && styles.on)}
          >
            <HugeiconsIcon icon={item.icon} size={20} strokeWidth={1.6} aria-hidden />
            {active ? <span aria-hidden {...stylex.props(styles.lamp)} /> : null}
            {!active && item.badge ? <span aria-hidden {...stylex.props(styles.badge)} /> : null}
          </button>
        </Tip>
      </li>
    )
  }

  return (
    <aside {...stylex.props(styles.root)}>
      <div role="img" aria-label={brand.name} {...stylex.props(styles.logo)}>
        {brand.logo ? (
          <img src={brand.logo} alt="" width={40} height={40} {...stylex.props(styles.logoImg)} />
        ) : (
          <span {...stylex.props(styles.mark)}>
            <HugeiconsIcon icon={Call02Icon} size={22} strokeWidth={1.8} aria-hidden />
          </span>
        )}
      </div>

      <nav aria-label="Main" {...stylex.props(styles.nav)}>
        <ul {...stylex.props(styles.list)}>{items.map(row)}</ul>
      </nav>

      <div {...stylex.props(styles.foot)}>
        {secondary.length ? <ul {...stylex.props(styles.list)}>{secondary.map(row)}</ul> : null}
        <Tip label={`${user.name} · ${user.role}`}>
          <img src={user.avatar} alt={user.name} width={44} height={44} {...stylex.props(styles.avatar)} />
        </Tip>
      </div>
    </aside>
  )
}

/** A label pill to the right of a rail item, shown while the pointer or focus is on it. */
function Tip({ label, children }: { label: string; children: ReactNode }) {
  const [on, setOn] = useState(false)
  return (
    <div
      onPointerEnter={() => setOn(true)}
      onPointerLeave={() => setOn(false)}
      onFocus={() => setOn(true)}
      onBlur={() => setOn(false)}
      {...stylex.props(styles.tipWrap)}
    >
      {children}
      <span aria-hidden {...stylex.props(styles.tip, on && styles.tipOn)}>
        {label}
      </span>
    </div>
  )
}

const styles = stylex.create({
  root: {
    width: 96,
    height: "100%",
    minHeight: 560,
    flexShrink: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 28,
    paddingBlock: 24,
    backgroundColor: "#EEEDE8",
    color: "#141312",
    fontFamily: "inherit",
  },
  logo: { display: "flex", alignItems: "center", justifyContent: "center", height: 44 },
  logoImg: { borderRadius: 12 },
  mark: {
    display: "inline-grid",
    placeItems: "center",
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: "#E1382D",
    color: "#FFFFFF",
  },
  nav: { flexGrow: 1 },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 6, justifyItems: "center" },
  foot: { display: "grid", gap: 14, justifyItems: "center" },
  tipWrap: { position: "relative", display: "flex" },
  item: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 48,
    height: 48,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    color: "#5F5D57",
    backgroundColor: { default: "transparent", ":hover": "#FFFFFF" },
    cursor: "pointer",
    outlineColor: "#141312",
    outlineOffset: { default: 2, ":focus-visible": 2 },
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  on: { backgroundColor: { default: "#141312", ":hover": "#141312" }, color: "#FFFFFF" },
  /* The off-hook lamp, lit on the current item's shoulder; the ring is a border, not a shadow. */
  lamp: {
    position: "absolute",
    top: 5,
    right: 5,
    width: 12,
    height: 12,
    borderRadius: 999,
    backgroundColor: "#E1382D",
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#141312",
    boxSizing: "border-box",
  },
  badge: {
    position: "absolute",
    top: 9,
    right: 9,
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: "#E1382D",
  },
  avatar: { display: "block", width: 44, height: 44, borderRadius: 999, objectFit: "cover", backgroundColor: "#E1DFD8" },
  tip: {
    position: "absolute",
    left: "calc(100% + 12px)",
    top: "50%",
    zIndex: 50,
    paddingBlock: 7,
    paddingInline: 12,
    borderRadius: 999,
    backgroundColor: "#141312",
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    pointerEvents: "none",
    opacity: 0,
    transform: "translate(-4px, -50%)",
    transitionProperty: "opacity, transform",
    transitionDuration: "140ms",
  },
  tipOn: { opacity: 1, transform: "translate(0, -50%)" },
})
