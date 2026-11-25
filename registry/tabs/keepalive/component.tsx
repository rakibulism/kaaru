"use client"

import { useRef, type KeyboardEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

export function Tabs({ items, value, onChange, label }: TabsProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKey = (e: KeyboardEvent, i: number) => {
    let next = -1
    if (e.key === "ArrowRight") next = (i + 1) % items.length
    else if (e.key === "ArrowLeft") next = (i - 1 + items.length) % items.length
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = items.length - 1
    if (next < 0) return
    e.preventDefault()
    onChange(items[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div role="tablist" aria-label={label} {...stylex.props(styles.group)}>
      {items.map((it, i) => {
        const active = it.id === value
        return (
          <button
            key={it.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(it.id)}
            onKeyDown={(e) => onKey(e, i)}
            {...stylex.props(styles.item, active && styles.active)}
          >
            {it.label}
            {it.count !== undefined ? (
              <span {...stylex.props(styles.count, active && styles.countActive)}>{it.count.toLocaleString("en-US")}</span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}

const styles = stylex.create({
  group: {
    boxSizing: "border-box",
    display: "inline-flex",
    gap: 2,
    padding: 4,
    maxWidth: "100%",
    overflowX: "auto",
    scrollbarWidth: "none",
    backgroundColor: "#FFFFFF",
    borderRadius: 999,
    fontFamily: "inherit",
  },
  item: {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    height: 36,
    minWidth: 44,
    paddingInline: 15,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#EEF0E6" },
    color: "#111111",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineOffset: 2,
    transitionProperty: "background-color, color",
    transitionDuration: "160ms",
  },
  active: { backgroundColor: { default: "#111111", ":hover": "#111111" }, color: "#FFFFFF" },
  count: {
    display: "inline-grid",
    placeItems: "center",
    minWidth: 22,
    height: 20,
    paddingInline: 6,
    borderRadius: 999,
    backgroundColor: "#F7F8F3",
    color: "#696969",
    fontSize: 11,
    fontWeight: 600,
    fontVariantNumeric: "tabular-nums",
  },
  countActive: { backgroundColor: "#DCFF44", color: "#111111" },
})
