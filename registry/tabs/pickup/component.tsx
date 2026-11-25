"use client"

import { useRef } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

/** Separate translucent round-square pills; the chosen one turns solid off-white. Arrow keys, Home and End move. */
export function Tabs({ items, value, onChange, label }: TabsProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const move = (i: number) => {
    const n = items.length
    const next = ((i % n) + n) % n
    refs.current[next]?.focus()
    onChange(items[next].id)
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
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") move(i + 1)
              else if (e.key === "ArrowLeft") move(i - 1)
              else if (e.key === "Home") move(0)
              else if (e.key === "End") move(items.length - 1)
              else return
              e.preventDefault()
            }}
            {...stylex.props(styles.item, on && styles.on)}
          >
            {it.label}
            {it.count !== undefined ? <span {...stylex.props(styles.count)}>{it.count.toLocaleString("en-US")}</span> : null}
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
    gap: 6,
    maxWidth: "100%",
    padding: 8,
    overflowX: "auto",
    scrollbarWidth: "none",
    borderRadius: 16,
    backgroundColor: "#E4DFD3",
    fontFamily: "inherit",
  },
  item: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 36,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 12,
    backgroundColor: { default: "rgba(255,255,255,.38)", ":hover": "rgba(255,255,255,.62)" },
    color: "#585652",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#CC4808",
    outlineOffset: 2,
    transitionProperty: "background-color, color",
    transitionDuration: "160ms",
  },
  on: { backgroundColor: { default: "#F4F4F2", ":hover": "#F4F4F2" }, color: "#1F201D" },
  count: { fontSize: 12, color: "#6E6B64", fontVariantNumeric: "tabular-nums" },
})
