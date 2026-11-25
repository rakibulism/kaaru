"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/** A white pill tray: the active tab is a black pill with icon and label, the others icon over label. */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <nav aria-label="Tabs" {...stylex.props(styles.bar)}>
      <ul {...stylex.props(styles.list)}>
        {items.map((it) => {
          const on = it.id === activeId
          return (
            <li key={it.id} {...stylex.props(styles.li, on && styles.liOn)}>
              <button
                type="button"
                aria-current={on ? "page" : undefined}
                aria-label={it.badge ? `${it.label}, ${it.badge} new` : undefined}
                onClick={() => onSelect?.(it.id)}
                {...stylex.props(styles.tab, on && styles.on)}
              >
                <span {...stylex.props(styles.iconWrap)}>
                  <HugeiconsIcon icon={it.icon} size={on ? 20 : 21} strokeWidth={1.6} aria-hidden />
                  {it.badge && !on ? <span aria-hidden {...stylex.props(styles.badge)}>{it.badge}</span> : null}
                </span>
                <span {...stylex.props(on ? styles.onLabel : styles.label)}>{it.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

const styles = stylex.create({
  bar: {
    boxSizing: "border-box",
    width: "100%",
    padding: 6,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.86)",
    backdropFilter: "saturate(180%) blur(22px)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E3E3E0",
    fontFamily: "inherit",
  },
  list: { display: "flex", alignItems: "center", gap: 2, margin: 0, padding: 0, listStyle: "none" },
  li: { flex: "1 1 0", minWidth: 0 },
  liOn: { flex: "1.7 1 0" },
  tab: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    width: "100%",
    minHeight: 54,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "#696969",
    font: "inherit",
    cursor: "pointer",
    outlineOffset: -2,
    transitionProperty: "transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.94)" },
  },
  on: { flexDirection: "row", gap: 7, backgroundColor: "#111111", color: "#FFFFFF" },
  iconWrap: { position: "relative", display: "inline-flex" },
  badge: {
    boxSizing: "border-box",
    position: "absolute",
    top: -5,
    right: -9,
    display: "inline-grid",
    placeItems: "center",
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    borderRadius: 999,
    backgroundColor: "#DCFF44",
    color: "#111111",
    fontSize: 10,
    fontWeight: 700,
  },
  onLabel: { fontSize: 15, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  label: { fontSize: 11, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" },
})
