"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/** A frosted capsule of tabs; the active one sits in a solid white pill. */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <div {...stylex.props(styles.root)}>
      <nav aria-label="Main" {...stylex.props(styles.bar)}>
        {items.map((t) => {
          const on = t.id === activeId
          return (
            <button
              key={t.id}
              type="button"
              aria-current={on ? "page" : undefined}
              aria-label={t.badge ? `${t.label}, ${t.badge} new` : undefined}
              onClick={() => onSelect?.(t.id)}
              {...stylex.props(styles.tab, on && styles.tabOn)}
            >
              <span {...stylex.props(styles.iconWrap)}>
                <HugeiconsIcon icon={t.icon} size={22} strokeWidth={1.6} aria-hidden="true" />
                {t.badge ? (
                  <span aria-hidden="true" {...stylex.props(styles.badge)}>
                    {t.badge > 99 ? "99+" : t.badge}
                  </span>
                ) : null}
              </span>
              <span {...stylex.props(styles.label)}>{t.label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}

const styles = stylex.create({
  root: {
    padding: 12,
    paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)",
    backgroundColor: "#dadce0",
    fontFamily: "inherit",
  },
  bar: {
    display: "grid",
    gridAutoFlow: "column",
    gridAutoColumns: "minmax(0, 1fr)",
    padding: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.75)",
    backgroundColor: "rgba(255,255,255,.42)",
    backdropFilter: "blur(24px) saturate(1.4)",
  },
  tab: {
    display: "grid",
    justifyItems: "center",
    gap: 2,
    minWidth: 0,
    paddingBlock: 8,
    paddingInline: 2,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "#5d6168",
    font: "inherit",
    cursor: "pointer",
    outlineColor: "#0f1114",
    outlineOffset: -2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transitionProperty: "background-color, color",
    transitionDuration: "160ms",
  },
  tabOn: { color: "#0f1114", backgroundColor: "#ffffff" },
  iconWrap: { position: "relative", display: "grid" },
  badge: {
    position: "absolute",
    top: -4,
    right: -10,
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    borderRadius: 999,
    backgroundColor: "#e5482c",
    color: "#ffffff",
    fontSize: 10,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
  },
  label: { fontSize: 11, maxWidth: "100%", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
})
