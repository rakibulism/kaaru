"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/** Floating frosted capsule; the active tab fills as an ink pill. */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <nav aria-label="Tabs" {...stylex.props(styles.root)}>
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
            <span {...stylex.props(styles.iconWrap)}>
              <HugeiconsIcon icon={it.icon} size={20} strokeWidth={1.6} aria-hidden />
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
    width: "min(100%, 440px)",
    display: "flex",
    justifyContent: "space-between",
    padding: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#DCDDE0",
    backgroundColor: "rgba(250,250,250,.72)",
    backdropFilter: "blur(24px) saturate(1.6)",
    color: "#5D5F66",
    fontFamily: "inherit",
  },
  tab: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    flexGrow: 1,
    flexBasis: 0,
    minWidth: 44,
    minHeight: 48,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "#5D5F66",
    font: "inherit",
    fontSize: 11,
    fontWeight: 600,
    cursor: "pointer",
    outlineColor: "#111214",
    outlineOffset: -2,
    transitionProperty: "background-color, color",
    transitionDuration: "160ms",
  },
  tabOn: { backgroundColor: "#111214", color: "#FFFFFF" },
  iconWrap: { position: "relative", display: "inline-grid", placeItems: "center" },
  badge: {
    position: "absolute",
    top: -5,
    left: 12,
    display: "grid",
    placeItems: "center",
    boxSizing: "border-box",
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    borderRadius: 999,
    backgroundColor: "#E4F24A",
    color: "#111214",
    fontSize: 10,
    fontWeight: 700,
  },
  label: { lineHeight: 1.1, whiteSpace: "nowrap" },
})
