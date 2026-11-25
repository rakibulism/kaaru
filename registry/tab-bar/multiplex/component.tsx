"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/** A dark glass capsule; the live tab sits on an acid-yellow pill. */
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
                  {it.badge ? <span aria-hidden {...stylex.props(styles.badge)}>{it.badge}</span> : null}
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
    boxSizing: "border-box",
    width: "100%",
    padding: 6,
    borderRadius: 999,
    backgroundColor: "rgba(20,20,20,.8)",
    backdropFilter: "saturate(160%) blur(24px)",
    WebkitBackdropFilter: "saturate(160%) blur(24px)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.08)",
    fontFamily: "inherit",
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "flex", gap: 2 },
  li: { flexGrow: 1, flexShrink: 1, flexBasis: 0, minWidth: 0 },
  tab: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    width: "100%",
    minHeight: 54,
    paddingInline: 2,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "#B4B4AE",
    font: "inherit",
    cursor: "pointer",
    transitionProperty: "background-color, color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.94)" },
  },
  on: { color: "#0A0A0A", backgroundColor: "#F1F42B" },
  iconWrap: { position: "relative", display: "inline-flex" },
  badge: {
    position: "absolute",
    top: -4,
    right: -10,
    display: "inline-flex",
    alignItems: "center",
    height: 15,
    paddingInline: 4,
    borderRadius: 3,
    backgroundColor: "#F1F42B",
    color: "#0A0A0A",
    fontSize: 10,
    fontWeight: 600,
    outlineWidth: 1,
    outlineStyle: "solid",
    outlineColor: "#0A0A0A",
  },
  label: { fontSize: 11, fontWeight: 500, letterSpacing: "0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" },
})
