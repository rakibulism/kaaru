"use client"

import { useRef, type KeyboardEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * Separate tinted coral chips with gaps between them; the chosen one turns white and semibold.
 * Counts ride along in a lighter weight. Scrolls sideways when it runs out of room.
 */
export function Tabs({ items, value, onChange, label }: TabsProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent, i: number) => {
    const last = items.length - 1
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1) : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : -1
    if (next < 0) return
    e.preventDefault()
    onChange(items[next].id)
    refs.current[next]?.focus()
  }
  return (
    <div role="tablist" aria-label={label} {...stylex.props(styles.group)}>
      {items.map((it, i) => {
        const on = it.id === value
        return (
          <button
            key={it.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(it.id)}
            onKeyDown={(e) => onKey(e, i)}
            {...stylex.props(styles.item, on && styles.on)}
          >
            {it.label}
            {it.count !== undefined ? <span {...stylex.props(styles.count, on && styles.countOn)}>{it.count.toLocaleString("en-US")}</span> : null}
          </button>
        )
      })}
    </div>
  )
}

const styles = stylex.create({
  group: { display: "flex", gap: 6, maxWidth: "100%", overflowX: "auto", scrollbarWidth: "none", fontFamily: "inherit" },
  item: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: { default: 40, [PHONE]: 44 },
    paddingInline: 16,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "rgba(200,80,40,.16)", ":hover": "rgba(200,80,40,.24)" },
    color: "#1E1214",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "160ms",
    outlineColor: "#1E1214",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  on: { backgroundColor: { default: "#FFFFFF", ":hover": "#FFFFFF" }, fontWeight: 600 },
  count: { fontSize: 13, fontWeight: 400, color: "#5E4A4C", fontVariantNumeric: "tabular-nums" },
  countOn: { color: "#5E4A4C" },
})
