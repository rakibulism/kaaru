"use client"

import { useRef, type KeyboardEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** A white pill track of choices; the chosen one is an ink pill. Scrolls sideways when it runs out of room. */
export function Tabs({ items, value, onChange, label }: TabsProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent, i: number) => {
    const last = items.length - 1
    const next = e.key === "ArrowRight" ? (i === last ? 0 : i + 1) : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : -1
    if (next < 0) return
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
            {it.count !== undefined ? (
              <span {...stylex.props(styles.count, on && styles.countOn)}>{it.count.toLocaleString("en-US")}</span>
            ) : null}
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
    padding: 4,
    maxWidth: "100%",
    boxSizing: "border-box",
    overflowX: "auto",
    scrollbarWidth: "none",
    backgroundColor: "#FFFFFF",
    borderRadius: 999,
    fontFamily: "inherit",
  },
  item: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: { default: 34, [PHONE]: 44 },
    paddingInline: { default: 14, [PHONE]: 16 },
    minWidth: { default: null, [PHONE]: 44 },
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#EDECE7" },
    color: "#5F5D57",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
    outlineColor: "#E1382D",
    outlineOffset: -2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  on: { backgroundColor: { default: "#141312", ":hover": "#141312" }, color: "#FFFFFF" },
  count: { fontSize: 12, color: "#A09D95", fontVariantNumeric: "tabular-nums" },
  countOn: { color: "#A3A09A" },
})
