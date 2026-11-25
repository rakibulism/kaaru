"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { SidebarItem, SidebarProps } from "../_contract"

/** A round icon rail straight on the canvas. Labels show as tooltips and stay in the accessibility tree. */
export function Sidebar({ brand, items, secondary = [], activeId, user, onSelect }: SidebarProps) {
  const row = (item: SidebarItem, quiet: boolean) => {
    const active = item.id === activeId
    return (
      <li key={item.id}>
        <button
          type="button"
          title={item.label}
          aria-current={active ? "page" : undefined}
          onClick={() => onSelect?.(item.id)}
          {...stylex.props(styles.item)}
        >
          <span {...stylex.props(styles.circle, quiet && styles.circleQuiet, active && styles.circleOn)}>
            <HugeiconsIcon icon={item.icon} size={quiet ? 18 : 19} strokeWidth={1.6} aria-hidden />
          </span>
          {item.badge ? (
            <span aria-hidden {...stylex.props(styles.badge)}>
              {item.badge}
            </span>
          ) : null}
          <span {...stylex.props(styles.sr)}>
            {item.label}
            {item.badge ? `, ${item.badge} new` : ""}
          </span>
        </button>
      </li>
    )
  }

  return (
    <aside {...stylex.props(styles.rail)}>
      <div {...stylex.props(styles.top)}>
        <span {...stylex.props(styles.brand)} title={brand.name}>
          {brand.logo ? <img src={brand.logo} alt="" width={22} height={22} /> : <span aria-hidden {...stylex.props(styles.disc)} />}
          <span {...stylex.props(styles.sr)}>{brand.name}</span>
        </span>
        <nav aria-label="Main">
          <ul {...stylex.props(styles.list)}>{items.map((it) => row(it, false))}</ul>
        </nav>
      </div>
      <div {...stylex.props(styles.foot)}>
        {secondary.length ? (
          <ul aria-label="Account" {...stylex.props(styles.list)}>
            {secondary.map((it) => row(it, true))}
          </ul>
        ) : null}
        <img src={user.avatar} alt={`${user.name}, ${user.role}`} title={user.name} width={44} height={44} {...stylex.props(styles.avatar)} />
      </div>
    </aside>
  )
}

const styles = stylex.create({
  rail: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 24,
    width: 84,
    height: "100%",
    minHeight: 560,
    paddingTop: 16,
    paddingBottom: 24,
    backgroundColor: "#EEF1F6",
    color: "#0B0D0E",
    fontFamily: "inherit",
  },
  top: { display: "grid", justifyItems: "center", gap: 20 },
  brand: { display: "inline-grid", placeItems: "center", width: 44, height: 44 },
  disc: { width: 30, height: 30, borderRadius: 999, backgroundColor: "#C3FF00", borderWidth: 6, borderStyle: "solid", borderColor: "#0B0D0E" },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8, justifyItems: "center" },
  foot: { display: "grid", justifyItems: "center", gap: 12 },
  item: {
    position: "relative",
    display: "inline-flex",
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "#5F646C",
    cursor: "pointer",
    outlineOffset: 2,
  },
  circle: {
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    borderRadius: 999,
    backgroundColor: { default: "#EEF0F4", ":hover": "#E3E6EC" },
    color: "#5F646C",
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  circleQuiet: { backgroundColor: { default: "transparent", ":hover": "#EEF0F4" } },
  circleOn: { backgroundColor: { default: "#C3FF00", ":hover": "#C3FF00" }, color: "#0B0D0E" },
  badge: {
    position: "absolute",
    top: -2,
    right: -4,
    minWidth: 18,
    height: 18,
    paddingInline: 5,
    display: "inline-grid",
    placeItems: "center",
    borderRadius: 999,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#EEF1F6",
    backgroundColor: "#0B0D0E",
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
    lineHeight: 1,
  },
  avatar: { width: 44, height: 44, borderRadius: 999, objectFit: "cover", backgroundColor: "#E6E9EF", display: "block" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
