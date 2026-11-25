"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/**
 * A floating glass capsule: every tab is icon over label, and the current one is a solid black pill
 * that grows a little wider. Every target is 52px tall.
 */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <nav aria-label="Tabs" {...stylex.props(styles.bar)}>
      <ul {...stylex.props(styles.list)}>
        {items.map((it) => {
          const on = it.id === activeId
          return (
            <li key={it.id} {...stylex.props(styles.li, on && styles.liOn)}>
              <button
                type="button"
                aria-current={on ? "page" : undefined}
                aria-label={it.badge ? `${it.label}, ${it.badge} new` : undefined}
                onClick={() => onSelect?.(it.id)}
                {...stylex.props(styles.tab, on && styles.on)}
              >
                <span {...stylex.props(styles.glyph)}>
                  <HugeiconsIcon icon={it.icon} size={on ? 20 : 21} strokeWidth={1.6} aria-hidden />
                  {it.badge ? <span aria-hidden {...stylex.props(styles.badge, on && styles.badgeOn)}>{it.badge}</span> : null}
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
    backgroundColor: "rgba(246,243,248,.74)",
    backdropFilter: "saturate(180%) blur(24px)",
    WebkitBackdropFilter: "saturate(180%) blur(24px)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.95)",
    fontFamily: "inherit",
  },
  list: { margin: 0, padding: 0, listStyle: "none", display: "flex", alignItems: "center", gap: 2 },
  li: { flexGrow: 1, flexBasis: 0, minWidth: 0 },
  liOn: { flexGrow: 1.35 },
  tab: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    width: "100%",
    height: 52,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "#66626C",
    font: "inherit",
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    outlineColor: "#D42E74",
    outlineOffset: 2,
    transitionProperty: "transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.95)" },
  },
  on: { backgroundColor: "#141316", color: "#FFFFFF", paddingInline: 8 },
  glyph: { position: "relative", display: "inline-flex", flexShrink: 0 },
  badge: {
    position: "absolute",
    top: -5,
    left: 13,
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    boxSizing: "border-box",
    display: "inline-grid",
    placeItems: "center",
    borderRadius: 999,
    backgroundColor: "#D42E74",
    color: "#FFFFFF",
    fontSize: 10,
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },
  badgeOn: { outlineWidth: 2, outlineStyle: "solid", outlineColor: "#141316" },
  label: { fontSize: 11, lineHeight: 1.1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" },
})
