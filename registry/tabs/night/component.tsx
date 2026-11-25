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
    display: "inline-flex",
    maxWidth: "100%",
    gap: 4,
    padding: 4,
    overflowX: "auto",
    scrollbarWidth: "none",
    borderRadius: 16,
    backgroundColor: "#111214",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#26282c",
    fontFamily: "inherit",
  },
  tab: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    flexShrink: 0,
    height: 40,
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 12,
    backgroundColor: { default: "transparent", ":hover": "#1c1e24" },
    color: "#8d9098",
    font: "inherit",
    fontSize: 14,
    cursor: "pointer",
    outlineColor: "#9db4ff",
    outlineOffset: -2,
    whiteSpace: "nowrap",
    transitionProperty: "background-color, color",
    transitionDuration: "160ms",
  },
  selected: { backgroundColor: { default: "#23262e", ":hover": "#23262e" }, color: "#ffffff" },
  count: { fontSize: 12, color: "#6c6f77", fontVariantNumeric: "tabular-nums" },
  countSelected: { color: "#9db4ff" },
})
