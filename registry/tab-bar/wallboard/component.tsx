"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <nav aria-label="Tabs" {...stylex.props(styles.bar)}>
      <ul {...stylex.props(styles.list)}>
        {items.map((it) => {
          const on = it.id === activeId
          return (
            <li key={it.id} {...stylex.props(styles.li)}>
              <button
                type="button"
                aria-current={on ? "page" : undefined}
                onClick={() => onSelect?.(it.id)}
                {...stylex.props(styles.tab, on && styles.on)}
              >
                <span {...stylex.props(styles.pill, on && styles.pillOn)}>
                  <HugeiconsIcon icon={it.icon} size={21} strokeWidth={1.6} aria-hidden />
                  {it.badge ? <span {...stylex.props(styles.badge)}>{it.badge}</span> : null}
                </span>
                <span {...stylex.props(styles.label)}>{it.label}</span>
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
    padding: 6,
    borderRadius: 999,
    backgroundColor: "#1B1A1D",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.10)",
    fontFamily: "inherit",
    lineHeight: 1.45,
  },
  list: { display: "flex", listStyle: "none", margin: 0, padding: 0 },
  li: { flex: "1 1 0", minWidth: 0 },
  tab: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    width: "100%",
    minHeight: 56,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "#A3A3A8",
    font: "inherit",
    cursor: "pointer",
    outlineColor: "#FF6A00",
    outlineOffset: -2,
    transitionProperty: "transform, color",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.94)" },
  },
  on: { color: "#FFFFFF" },
  pill: { position: "relative", display: "inline-grid", placeItems: "center", width: 52, height: 30, borderRadius: 999, color: "inherit" },
  pillOn: { backgroundColor: "#FF6A00", color: "#1B1A1D" },
  badge: {
    position: "absolute",
    top: -3,
    right: 4,
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#1B1A1D",
    fontSize: 10,
    fontWeight: 600,
    lineHeight: "16px",
    textAlign: "center",
    fontVariantNumeric: "tabular-nums",
  },
  label: { fontSize: 11, fontWeight: 500, letterSpacing: "0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" },
})
