"use client"

import { useRef, type KeyboardEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

export function Tabs({ items, value, onChange, label }: TabsProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (i + step + items.length) % items.length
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
    padding: 3,
    maxWidth: "100%",
    overflowX: "auto",
    scrollbarWidth: "none",
    backgroundColor: "#F2F2F3",
    borderRadius: 999,
    fontFamily: "inherit",
  },
  item: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: { default: 38, [PHONE]: 44 },
    paddingInline: 16,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#E8E8EA" },
    color: "#6B6B70",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#FF6A00",
    outlineOffset: 2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  on: { backgroundColor: { default: "#1B1A1D", ":hover": "#1B1A1D" }, color: "#FFFFFF" },
  count: { fontSize: 13, fontVariantNumeric: "tabular-nums", color: "#A3A3A8" },
  countOn: { color: "#A3A3A8" },
})
