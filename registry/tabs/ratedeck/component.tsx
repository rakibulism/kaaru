"use client"

import { useRef, type KeyboardEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

/** A pill track in pale gray-teal; the chosen tab is a near-white pill in ink, the rest muted. */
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
    <div role="tablist" aria-label={label} {...stylex.props(s.group)}>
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
            {...stylex.props(s.item, on && s.on)}
          >
            {it.label}
            {it.count !== undefined ? <span {...stylex.props(s.count, on && s.countOn)}>{it.count.toLocaleString("en-US")}</span> : null}
          </button>
        )
      })}
    </div>
  )
}

const s = stylex.create({
  group: {
    display: "inline-flex",
    gap: 2,
    padding: 3,
    maxWidth: "100%",
    overflowX: "auto",
    scrollbarWidth: "none",
    backgroundColor: "#EEF2F2",
    borderRadius: 999,
    fontFamily: "inherit",
  },
  item: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 30,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#E3E9E9" },
    color: "#556265",
    font: "inherit",
    fontSize: 13,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "160ms",
    outlineColor: "#006889",
    outlineOffset: -2,
  },
  on: { backgroundColor: { default: "#F9FAFA", ":hover": "#F9FAFA" }, color: "#0E1515", fontWeight: 500 },
  count: { fontSize: 12, color: "#556265", fontVariantNumeric: "tabular-nums", fontWeight: 400 },
  countOn: { color: "#006889" },
})
