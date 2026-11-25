"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { SidebarItem, SidebarProps } from "../_contract"

/** An icon rail of round knobs on a black canvas. Labels show as a white pill on hover or focus. */
export function Sidebar({ brand, items, secondary = [], activeId, user, onSelect }: SidebarProps) {
  const knob = (item: SidebarItem) => {
    const active = item.id === activeId
    return (
      <li key={item.id} {...stylex.props(styles.li)}>
        <button
          type="button"
          aria-current={active ? "page" : undefined}
          aria-label={item.badge ? `${item.label}, ${item.badge} new` : item.label}
          onClick={() => onSelect?.(item.id)}
          {...stylex.props(styles.item, active && styles.on, stylex.defaultMarker())}
        >
          <HugeiconsIcon icon={item.icon} size={19} strokeWidth={1.6} aria-hidden />
          {item.badge ? <i aria-hidden {...stylex.props(styles.dot, active && styles.dotOn)} /> : null}
          <span aria-hidden {...stylex.props(styles.tip)}>{item.label}</span>
        </button>
      </li>
    )
  }

  return (
    <aside {...stylex.props(styles.rail)}>
      <span role="img" aria-label={brand.name} title={brand.name} {...stylex.props(styles.brand)}>
        {brand.logo ? (
          <img src={brand.logo} alt="" width={26} height={26} />
        ) : (
          <svg width={29} height={29} viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M18.93 8 A8 8 0 1 1 12 4" stroke="#121212" strokeWidth={2.6} strokeLinecap="round" />
            <circle cx={12} cy={12} r={3} fill="#121212" />
          </svg>
        )}
      </span>
      <nav aria-label="Main" {...stylex.props(styles.nav)}>
        <ul {...stylex.props(styles.list)}>{items.map(knob)}</ul>
      </nav>
      <div {...stylex.props(styles.foot)}>
        {secondary.length ? <ul {...stylex.props(styles.list)}>{secondary.map(knob)}</ul> : null}
        <img src={user.avatar} alt={`${user.name}, ${user.role}`} title={`${user.name}, ${user.role}`} width={44} height={44} {...stylex.props(styles.avatar)} />
      </div>
    </aside>
  )
}

const styles = stylex.create({
  rail: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 28,
    width: 88,
    height: "100%",
    minHeight: 560,
    flexShrink: 0,
    paddingBlock: 20,
    backgroundColor: "#101010",
    color: "#ffffff",
    fontFamily: "inherit",
  },
  brand: { display: "inline-grid", placeItems: "center", width: 44, height: 44, flexShrink: 0, borderRadius: 999, backgroundColor: "#d7ff00" },
  nav: { display: "grid" },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 6 },
  li: { position: "relative" },
  item: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#333333", ":hover": "#404040" },
    color: "#ffffff",
    cursor: "pointer",
    outlineColor: "#d7ff00",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  on: { backgroundColor: { default: "#ffffff", ":hover": "#ffffff" }, color: "#111111" },
  dot: { position: "absolute", top: 10, right: 11, width: 7, height: 7, borderRadius: 999, backgroundColor: "#ff7a6b", outlineWidth: 2, outlineStyle: "solid", outlineColor: "#333333", outlineOffset: 0 },
  dotOn: { outlineColor: "#ffffff" },
  tip: {
    position: "absolute",
    left: 54,
    top: "50%",
    zIndex: 20,
    transform: "translateY(-50%)",
    paddingBlock: 6,
    paddingInline: 12,
    borderRadius: 999,
    backgroundColor: "#ffffff",
    color: "#111111",
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: "nowrap",
    pointerEvents: "none",
    opacity: { default: 0, [stylex.when.ancestor(":hover")]: 1, [stylex.when.ancestor(":focus-visible")]: 1 },
    visibility: { default: "hidden", [stylex.when.ancestor(":hover")]: "visible", [stylex.when.ancestor(":focus-visible")]: "visible" },
    transitionProperty: "opacity",
    transitionDuration: "140ms",
  },
  foot: { display: "grid", justifyItems: "center", gap: 10, marginTop: "auto" },
  avatar: { display: "block", width: 44, height: 44, borderRadius: 999, objectFit: "cover", backgroundColor: "#e9e2d4" },
})
