"use client"

import { useRef } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

/** Text tabs on dark: gray until chosen, then light with a 1.5px green underline. Arrow keys, Home and End move. */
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
            {...stylex.props(styles.tab, on && styles.on)}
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
    gap: 20,
    maxWidth: "100%",
    paddingInline: 16,
    overflowX: "auto",
    scrollbarWidth: "none",
    backgroundColor: "#141316",
    borderRadius: 14,
    fontFamily: "inherit",
  },
  tab: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 44,
    paddingInline: 2,
    flexShrink: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: { default: "#A6A3AB", ":hover": "#F5F4F2" },
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: -2,
    "::after": { content: '""', position: "absolute", insetInline: 0, bottom: 6, height: 1.5, borderRadius: 2, backgroundColor: "transparent" },
  },
  on: {
    color: { default: "#F5F4F2", ":hover": "#F5F4F2" },
    "::after": { content: '""', position: "absolute", insetInline: 0, bottom: 6, height: 1.5, borderRadius: 2, backgroundColor: "#6ECC64" },
  },
  count: { fontSize: 12, color: "#8A8790", fontVariantNumeric: "tabular-nums" },
})
