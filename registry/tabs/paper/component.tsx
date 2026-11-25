"use client"

import { useId, useRef, type KeyboardEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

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
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown} {...stylex.props(styles.list)}>
      {items.map((item, i) => {
        const selected = item.id === value
        return (
          <button
            key={item.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${item.id}`}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.id)}
            {...stylex.props(styles.tab, selected && styles.selected)}
          >
            {item.label}
            {item.count !== undefined ? (
              <span {...stylex.props(styles.count, selected && styles.countSelected)}>{item.count}</span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}

const styles = stylex.create({
  list: {
    display: "flex",
    gap: 20,
    overflowX: "auto",
    scrollbarWidth: "none",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#e7e3dc",
    fontFamily: "inherit",
    minWidth: 0,
  },
  tab: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    flexShrink: 0,
    height: 36,
    padding: 0,
    marginBottom: -1,
    borderWidth: 0,
    borderBottomWidth: 2,
    borderBottomStyle: "solid",
    borderBottomColor: "transparent",
    backgroundColor: "transparent",
    color: { default: "#8a857d", ":hover": "#1b1a18" },
    font: "inherit",
    fontSize: 13,
    cursor: "pointer",
    outlineOffset: -2,
    whiteSpace: "nowrap",
  },
  selected: { borderBottomColor: "#1b1a18", color: "#1b1a18", fontWeight: 500 },
  count: { fontSize: 11, color: "#a39e96", fontVariantNumeric: "tabular-nums", fontWeight: 400 },
  countSelected: { color: "#5d5952" },
})
