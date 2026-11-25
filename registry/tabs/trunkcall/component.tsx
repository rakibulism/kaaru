"use client"

import { useRef, type KeyboardEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

/** A segmented pill track: the current choice sits on a cream pill, the rest are muted text. */
export function Tabs({ items, value, onChange, label }: TabsProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent, i: number) => {
    let next = -1
    if (e.key === "ArrowRight") next = (i + 1) % items.length
    if (e.key === "ArrowLeft") next = (i - 1 + items.length) % items.length
    if (e.key === "Home") next = 0
    if (e.key === "End") next = items.length - 1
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
  group: {
    display: "inline-flex",
    gap: 2,
    padding: 4,
    maxWidth: "100%",
    overflowX: "auto",
    scrollbarWidth: "none",
    backgroundColor: "rgba(120,128,100,0.10)",
    borderRadius: 999,
    fontFamily: "inherit",
  },
  item: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 32,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "rgba(120,128,100,0.17)" },
    color: "#545E47",
    font: "inherit",
    fontSize: 13,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
    outlineColor: "#1E2812",
    outlineOffset: -2,
  },
  on: { backgroundColor: { default: "#F7F4EA", ":hover": "#F7F4EA" }, color: "#1E2812", fontWeight: 600 },
  count: { fontSize: 12, fontWeight: 400, color: "#545E47", fontVariantNumeric: "tabular-nums" },
  countOn: { color: "#1E2812" },
})
