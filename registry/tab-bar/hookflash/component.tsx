"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/**
 * A burnt-black capsule: the active tab is a white pill with its icon and label, the others are
 * round glass buttons (labels kept for screen readers). Every target is at least 48pt.
 */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <nav aria-label="Tabs" {...stylex.props(styles.bar)}>
      <ul {...stylex.props(styles.list)}>
        {items.map((it) => {
          const on = it.id === activeId
          return (
            <li key={it.id} {...stylex.props(on ? styles.liOn : styles.li)}>
              <button
                type="button"
                aria-current={on ? "page" : undefined}
                aria-label={on ? undefined : it.badge ? `${it.label}, ${it.badge} new` : it.label}
                title={on ? undefined : it.label}
                onClick={() => onSelect?.(it.id)}
                {...stylex.props(styles.tab, on ? styles.on : styles.round)}
              >
                <HugeiconsIcon icon={it.icon} size={on ? 20 : 21} strokeWidth={1.6} aria-hidden />
                {on ? <span {...stylex.props(styles.label)}>{it.label}</span> : null}
                {it.badge && !on ? <span aria-hidden {...stylex.props(styles.badge)}>{it.badge}</span> : null}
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
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.08)",
    backgroundColor: "rgba(31,19,21,.92)",
    backdropFilter: "blur(24px) saturate(160%)",
    WebkitBackdropFilter: "blur(24px) saturate(160%)",
    fontFamily: "inherit",
  },
  list: { display: "flex", alignItems: "center", gap: 5, margin: 0, padding: 0, listStyle: "none" },
  li: { flex: "0 0 auto" },
  liOn: { flex: "1 1 auto", minWidth: 0 },
  tab: {
    position: "relative",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    width: "100%",
    height: 50,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    color: "#FFF4EE",
    font: "inherit",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.94)" },
    outlineColor: "#FF7A3D",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  round: { width: 48, backgroundColor: { default: "rgba(255,255,255,.08)", ":hover": "rgba(255,255,255,.14)" } },
  on: { paddingInline: 14, backgroundColor: "#FFFFFF", color: "#1E1214" },
  label: { fontSize: 15, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  badge: {
    position: "absolute",
    top: 4,
    right: 2,
    display: "inline-grid",
    placeItems: "center",
    minWidth: 18,
    height: 18,
    paddingInline: 5,
    boxSizing: "border-box",
    borderRadius: 999,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#1F1315",
    backgroundColor: "#FF7A3D",
    color: "#1E1214",
    fontSize: 10,
    fontWeight: 700,
    fontVariantNumeric: "tabular-nums",
  },
})
