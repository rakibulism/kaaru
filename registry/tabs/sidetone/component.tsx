"use client"

import { useId, useRef, type KeyboardEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

/** Pills on a black track; the chosen one fills white. */
export function Tabs({ items, value, onChange, label }: TabsProps) {
  const uid = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = items.findIndex((t) => t.id === value)
    let next = -1
    if (event.key === "ArrowRight") next = (current + 1) % items.length
    else if (event.key === "ArrowLeft") next = (current - 1 + items.length) % items.length
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = items.length - 1
    if (next < 0) return
    event.preventDefault()
    onChange(items[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown} {...stylex.props(styles.group)}>
      {items.map((item, i) => {
        const on = item.id === value
        return (
          <button
            key={item.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${item.id}`}
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(item.id)}
            {...stylex.props(styles.item, on && styles.on)}
          >
            {item.label}
            {item.count !== undefined ? <span {...stylex.props(styles.count, on && styles.countOn)}>{item.count.toLocaleString("en-US")}</span> : null}
          </button>
        )
      })}
    </div>
  )
}

const styles = stylex.create({
  group: {
    display: "inline-flex",
    gap: 4,
    padding: 4,
    maxWidth: "100%",
    overflowX: "auto",
    scrollbarWidth: "none",
    backgroundColor: "#101010",
    borderRadius: 999,
    fontFamily: "inherit",
  },
  item: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 36,
    paddingInline: 16,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#363636" },
    color: "#9e9e9e",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#d7ff00",
    outlineOffset: -2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  on: { backgroundColor: { default: "#ffffff", ":hover": "#ffffff" }, color: "#111111", fontWeight: 600 },
  count: { fontSize: 12, fontWeight: 500, color: "#7a7a7a", fontVariantNumeric: "tabular-nums" },
  countOn: { color: "#4d4d4d" },
})
