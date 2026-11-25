"use client"

import { useRef } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

/** A gray pill track; the chosen pill fills ink. Arrow keys, Home and End move between tabs. */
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
    maxWidth: "100%",
    padding: 3,
    boxSizing: "border-box",
    overflowX: "auto",
    scrollbarWidth: "none",
    backgroundColor: "#F6F6F6",
    borderRadius: 999,
    fontFamily: "inherit",
  },
  item: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 34,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#ECECEC" },
    color: "#545454",
    font: "inherit",
    fontSize: 13,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#161616",
    outlineOffset: -2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  on: { backgroundColor: { default: "#161616", ":hover": "#161616" }, color: "#FFFFFF", fontWeight: 500 },
  count: { fontSize: 12, color: "#9A9A9A", fontVariantNumeric: "tabular-nums" },
  countOn: { color: "#BDBDBD" },
})
