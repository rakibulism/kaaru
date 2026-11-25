"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/**
 * A dark capsule tab bar. The current tab is a white pill with the off-hook lamp lit beside its
 * label; the others are muted glyphs on the near-black glass.
 */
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
                aria-label={it.badge ? `${it.label}, ${it.badge} new` : undefined}
                onClick={() => onSelect?.(it.id)}
                {...stylex.props(styles.tab, on && styles.on)}
              >
                <span {...stylex.props(styles.iconWrap)}>
                  <HugeiconsIcon icon={it.icon} size={22} strokeWidth={1.6} aria-hidden />
                  {it.badge && !on ? <span aria-hidden {...stylex.props(styles.badge)}>{it.badge}</span> : null}
                </span>
                <span {...stylex.props(styles.label)}>
                  {on ? <span aria-hidden {...stylex.props(styles.lamp)} /> : null}
                  {it.label}
                </span>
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
    boxSizing: "border-box",
    padding: 6,
    borderRadius: 999,
    backgroundColor: "rgba(20,19,18,.92)",
    backdropFilter: "saturate(160%) blur(20px)",
    WebkitBackdropFilter: "saturate(160%) blur(20px)",
    fontFamily: "inherit",
  },
  list: { display: "flex", gap: 2, margin: 0, padding: 0, listStyle: "none" },
  li: { flex: "1 1 0", minWidth: 0 },
  tab: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    minHeight: 56,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "#A3A09A",
    font: "inherit",
    cursor: "pointer",
    transitionProperty: "background-color, color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.94)" },
    outlineColor: "#FFFFFF",
    outlineOffset: -2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  on: { color: "#141312", backgroundColor: "#FFFFFF" },
  iconWrap: { position: "relative", display: "inline-flex" },
  badge: {
    position: "absolute",
    top: -4,
    right: -9,
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    boxSizing: "border-box",
    display: "inline-grid",
    placeItems: "center",
    borderRadius: 999,
    backgroundColor: "#D4331F",
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: 600,
    fontVariantNumeric: "tabular-nums",
  },
  label: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: "0.01em",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "100%",
  },
  lamp: { width: 5, height: 5, flexShrink: 0, borderRadius: 999, backgroundColor: "#D4331F" },
})
