"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/** A frosted tray of round icon wells; the current tab is the lime well. */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <nav aria-label="Tabs" {...stylex.props(styles.bar)}>
      <ul {...stylex.props(styles.list)} style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map((it) => {
          const on = it.id === activeId
          return (
            <li key={it.id} {...stylex.props(styles.li)}>
              <button type="button" aria-current={on ? "page" : undefined} onClick={() => onSelect?.(it.id)} {...stylex.props(styles.tab)}>
                <span {...stylex.props(styles.circle, on && styles.circleOn)}>
                  <HugeiconsIcon icon={it.icon} size={19} strokeWidth={1.6} aria-hidden />
                  {it.badge ? (
                    <span aria-hidden {...stylex.props(styles.badge)}>
                      {it.badge}
                    </span>
                  ) : null}
                </span>
                <span {...stylex.props(styles.label, on && styles.labelOn)}>{it.label}</span>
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
    paddingBlock: 8,
    paddingInline: 6,
    borderRadius: 28,
    backgroundColor: "rgba(249,250,252,.86)",
    backdropFilter: "blur(16px)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E3E6EB",
    color: "#0B0D0E",
    fontFamily: "inherit",
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 2 },
  li: { minWidth: 0 },
  tab: {
    display: "grid",
    justifyItems: "center",
    gap: 3,
    width: "100%",
    padding: 0,
    borderWidth: 0,
    borderRadius: 16,
    backgroundColor: "transparent",
    color: "#5F646C",
    font: "inherit",
    cursor: "pointer",
    outlineOffset: 2,
  },
  circle: {
    position: "relative",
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
    borderColor: "#F9FAFC",
    backgroundColor: "#0B0D0E",
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: 500,
    lineHeight: 1,
  },
  label: { maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 10.5, color: "#5F646C" },
  labelOn: { color: "#0B0D0E", fontWeight: 500 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
