"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/** Dark glass capsule; the active tab's icon sits in a lime pill. */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <nav aria-label="Tabs" {...stylex.props(styles.root, styles.cols(items.length))}>
      {items.map((it) => {
        const on = it.id === activeId
        return (
          <button
            key={it.id}
            type="button"
            aria-current={on ? "page" : undefined}
            onClick={() => onSelect?.(it.id)}
            {...stylex.props(styles.tab, on && styles.tabOn)}
          >
            <span {...stylex.props(styles.icon, on && styles.iconOn)}>
              <HugeiconsIcon icon={it.icon} size={22} strokeWidth={on ? 1.8 : 1.5} aria-hidden />
              {it.badge ? <span {...stylex.props(styles.badge)}>{it.badge}</span> : null}
            </span>
            <span {...stylex.props(styles.label)}>{it.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    width: "100%",
    display: "grid",
    alignItems: "center",
    height: 68,
    paddingInline: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.12)",
    backgroundColor: "rgba(24,24,27,.72)",
    backdropFilter: "saturate(1.6) blur(24px)",
    fontFamily: "inherit",
  },
  cols: (n: number) => ({ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }),
  tab: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    height: 60,
    minWidth: 44,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "#A6A6B0",
    font: "inherit",
    fontSize: 11,
    cursor: "pointer",
    outlineColor: "#DDF247",
    outlineOffset: -2,
  },
  tabOn: { color: "#F4F4F6" },
  icon: { position: "relative", display: "grid", placeItems: "center", width: 48, height: 30, borderRadius: 999 },
  iconOn: { backgroundColor: "#DDF247", color: "#141416" },
  badge: {
    position: "absolute",
    top: -3,
    right: 2,
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    borderRadius: 999,
    backgroundColor: "#FF6FB1",
    color: "#141416",
    fontSize: 10,
    fontWeight: 600,
  },
  label: { lineHeight: 1.1, whiteSpace: "nowrap" },
})
