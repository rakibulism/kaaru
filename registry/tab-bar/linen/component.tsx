"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/**
 * The native iOS tab bar on translucent white with a half-pixel hairline on top: 23px icons over
 * small labels in a soft gray, the current tab in deep blue, counts in a small blue pill.
 */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <nav aria-label="Pages" {...stylex.props(styles.bar)}>
      {items.map((it) => {
        const on = it.id === activeId
        return (
          <button
            key={it.id}
            type="button"
            aria-current={on ? "page" : undefined}
            aria-label={it.badge ? `${it.label}, ${it.badge} new` : undefined}
            onClick={() => onSelect?.(it.id)}
            {...stylex.props(styles.tab, on && styles.tabOn)}
          >
            <span {...stylex.props(styles.icon)}>
              <HugeiconsIcon icon={it.icon} size={23} strokeWidth={1.6} aria-hidden />
              {it.badge ? (
                <span aria-hidden {...stylex.props(styles.badge)}>
                  {it.badge > 99 ? "99+" : it.badge}
                </span>
              ) : null}
            </span>
            <span {...stylex.props(styles.label)}>{it.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

const styles = stylex.create({
  bar: {
    boxSizing: "border-box",
    display: "grid",
    gridAutoFlow: "column",
    gridAutoColumns: "minmax(0, 1fr)",
    width: "100%",
    paddingTop: 6,
    paddingBottom: "max(8px, env(safe-area-inset-bottom))",
    backgroundColor: "rgba(255,255,255,.86)",
    backdropFilter: "saturate(180%) blur(18px)",
    WebkitBackdropFilter: "saturate(180%) blur(18px)",
    borderTopWidth: 0.5,
    borderTopStyle: "solid",
    borderTopColor: "rgba(42, 51, 66, 0.075)",
    fontFamily: "inherit",
  },
  tab: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 3,
    minWidth: 0,
    minHeight: 42,
    paddingBlock: 0,
    paddingInline: 2,
    borderWidth: 0,
    borderRadius: 10,
    backgroundColor: "transparent",
    color: "#6E7480",
    font: "inherit",
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    outlineColor: "#3284F6",
    outlineOffset: 0,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  tabOn: { color: "#1D518D" },
  icon: { position: "relative", display: "flex" },
  badge: {
    position: "absolute",
    top: -4,
    insetInlineStart: 16,
    boxSizing: "border-box",
    minWidth: 17,
    height: 17,
    paddingInline: 4,
    borderRadius: 999,
    backgroundColor: "#3284F6",
    color: "#FFFFFF",
    fontSize: 10.5,
    fontWeight: 600,
    lineHeight: "17px",
    textAlign: "center",
    fontVariantNumeric: "tabular-nums",
  },
  label: { maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 10.5, fontWeight: 500 },
})
