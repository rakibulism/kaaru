"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/** The phone's bottom bar: a rounded sage glass slab, icons over 11px labels, the current tab in bold ink. */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <nav aria-label="Main" {...stylex.props(styles.bar)}>
      <ul {...stylex.props(styles.list)}>
        {items.map((it) => {
          const on = it.id === activeId
          return (
            <li key={it.id} {...stylex.props(styles.cell)}>
              <button type="button" aria-current={on ? "page" : undefined} onClick={() => onSelect?.(it.id)} {...stylex.props(styles.tab, on && styles.on)}>
                <span {...stylex.props(styles.iconWrap)}>
                  <HugeiconsIcon icon={it.icon} size={20} strokeWidth={1.6} aria-hidden />
                  {it.badge ? (
                    <span {...stylex.props(styles.badge)}>
                      <span aria-hidden>{it.badge}</span>
                    </span>
                  ) : null}
                </span>
                <span {...stylex.props(styles.label)}>{it.label}</span>
                {it.badge ? <span {...stylex.props(styles.sr)}>, {it.badge} new</span> : null}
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
    width: "100%",
    padding: 4,
    borderRadius: 16,
    backgroundColor: "#E7EBDE",
    color: "#1E2812",
    fontFamily: "inherit",
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "flex", justifyContent: "space-around" },
  cell: { flexGrow: 1, flexBasis: 0, minWidth: 0 },
  tab: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    height: 54,
    paddingInline: 4,
    borderWidth: 0,
    borderRadius: 16,
    backgroundColor: "transparent",
    color: "#545E47",
    font: "inherit",
    fontSize: 11,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "color",
    transitionDuration: "140ms",
    outlineColor: "#1E2812",
    outlineOffset: -2,
  },
  on: { color: "#1E2812", fontWeight: 600 },
  iconWrap: { position: "relative", display: "inline-flex" },
  badge: {
    position: "absolute",
    top: -5,
    left: 13,
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    display: "inline-grid",
    placeItems: "center",
    borderRadius: 999,
    backgroundColor: "#FDC985",
    color: "#1E2812",
    fontSize: 10,
    fontWeight: 600,
    lineHeight: 1,
  },
  label: { maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
