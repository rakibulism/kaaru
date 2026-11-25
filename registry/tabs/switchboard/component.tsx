"use client"

import { useRef, type KeyboardEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

export function Tabs({ items, value, onChange, label }: TabsProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent, i: number) => {
    const last = items.length - 1
    const next = e.key === "ArrowRight" ? (i === last ? 0 : i + 1) : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null
    if (next === null) return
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
            {it.count !== undefined ? <span {...stylex.props(styles.count, on && styles.countOn)}>{new Intl.NumberFormat("en-US").format(it.count)}</span> : null}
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
    overflowX: "auto",
    scrollbarWidth: "none",
    padding: 3,
    backgroundColor: "#2A2C2E",
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderTopColor: "rgba(255,255,255,0.07)",
    fontFamily: "inherit",
  },
  item: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 34,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#373739" },
    color: "#99A8A3",
    font: "inherit",
    fontSize: 13,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#3DDC68",
    outlineOffset: -2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  on: {
    backgroundColor: { default: "#3A4440", ":hover": "#3A4440" },
    backgroundImage: "linear-gradient(180deg, #4E5A52, #3A4440)",
    borderTopColor: "rgba(255,255,255,0.1)",
    color: "#F2F4F3",
  },
  count: { fontSize: 12, color: "#5C6866", fontVariantNumeric: "tabular-nums" },
  countOn: { color: "#3DDC68" },
})
