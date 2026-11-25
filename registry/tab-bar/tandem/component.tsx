"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/** A floating frosted capsule: each tab an icon over a small label, the current one's icon in an ink pill. */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <nav aria-label="Tabs" {...stylex.props(s.bar)}>
      {items.map((it) => {
        const on = it.id === activeId
        return (
          <button
            key={it.id}
            type="button"
            aria-current={on ? "page" : undefined}
            aria-label={it.badge ? `${it.label}, ${it.badge} new` : undefined}
            onClick={() => onSelect?.(it.id)}
            {...stylex.props(s.tab)}
          >
            <span {...stylex.props(s.icon, on && s.iconOn)}>
              <HugeiconsIcon icon={it.icon} size={20} strokeWidth={1.6} aria-hidden />
              {it.badge ? (
                <span aria-hidden {...stylex.props(s.badge)}>
                  {it.badge}
                </span>
              ) : null}
            </span>
            <span {...stylex.props(s.label, on && s.labelOn)}>{it.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

const s = stylex.create({
  bar: {
    display: "grid",
    gridAutoFlow: "column",
    gridAutoColumns: "minmax(0, 1fr)",
    alignItems: "center",
    width: "100%",
    height: 68,
    paddingInline: 6,
    borderRadius: 999,
    backgroundColor: "rgba(242,241,246,.72)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#D6D5DD",
    backdropFilter: "blur(24px) saturate(180%)",
    fontFamily: "inherit",
  },
  tab: {
    display: "grid",
    justifyItems: "center",
    gap: 2,
    minWidth: 0,
    paddingBlock: 6,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#5E5D63",
    font: "inherit",
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    transform: { default: null, ":active": "scale(.94)" },
    transitionProperty: "transform",
    transitionDuration: "120ms",
    outlineColor: "#7000FF",
    outlineOffset: -2,
    borderRadius: 999,
  },
  icon: { position: "relative", display: "inline-grid", placeItems: "center", width: 40, height: 28, borderRadius: 999 },
  iconOn: { backgroundColor: "#0B0B0F", color: "#FFFFFF" },
  badge: {
    position: "absolute",
    top: -4,
    right: -2,
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    display: "inline-grid",
    placeItems: "center",
    borderRadius: 999,
    backgroundColor: "#90FF00",
    color: "#0B0B0F",
    fontSize: 10,
    fontWeight: 500,
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },
  label: { maxWidth: "100%", fontSize: 10.5, letterSpacing: "0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  labelOn: { color: "#0B0B0F", fontWeight: 500 },
})
