"use client"

import { useRef, type KeyboardEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

/** A hairline-outlined capsule of choices; the selected one fills ink. */
export function Tabs({ items, value, onChange, label }: TabsProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent, i: number) => {
    const next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : null
    if (next === null) return
    e.preventDefault()
    const j = (next + items.length) % items.length
    onChange(items[j].id)
    refs.current[j]?.focus()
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
            {it.count != null ? <span {...stylex.props(s.count, on && s.countOn)}>{it.count.toLocaleString("en-US")}</span> : null}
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
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#D6D5DD",
    backgroundColor: "#F2F1F6",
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
    backgroundColor: { default: "transparent", ":hover": "#F4F3F8" },
    color: "#5E5D63",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
    outlineColor: "#7000FF",
    outlineOffset: 2,
  },
  on: { backgroundColor: { default: "#0B0B0F", ":hover": "#0B0B0F" }, color: "#FFFFFF" },
  count: { fontSize: 12, color: "#A3A2AA", fontVariantNumeric: "tabular-nums" },
  countOn: { color: "rgba(255,255,255,.7)" },
})
