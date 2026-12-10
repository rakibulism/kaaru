"use client"

import { useRef, type KeyboardEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

/**
 * A segmented control on a faint blue tray with a 3px inset. The chosen tab lifts onto white with a
 * blue-tinted hairline instead of a shadow; counts sit faint after the label.
 */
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
    <div role="tablist" aria-label={label} {...stylex.props(styles.list)}>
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
            {...stylex.props(styles.tab, on && styles.on)}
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
  list: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    maxWidth: "100%",
    padding: 3,
    borderRadius: 10,
    backgroundColor: "color-mix(in srgb, #1D518D 4%, #FFFFFF)",
    overflowX: "auto",
    scrollbarWidth: "none",
    fontFamily: "inherit",
  },
  tab: {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    flexShrink: 0,
    height: { default: 30, "@media (pointer: coarse)": 34 },
    paddingBlock: 0,
    paddingInline: 10,
    borderRadius: 7,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    backgroundColor: "transparent",
    color: { default: "#5E6673", ":hover": "#2A3342" },
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color, border-color",
    transitionDuration: "140ms",
    outlineColor: "#3284F6",
    outlineOffset: -1,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  on: {
    backgroundColor: "#FFFFFF",
    borderColor: "color-mix(in srgb, #1D518D 12%, transparent)",
    color: { default: "#2A3342", ":hover": "#2A3342" },
  },
  count: { fontSize: 12, fontWeight: 500, color: "#6E7480", fontVariantNumeric: "tabular-nums" },
  countOn: { color: "#5E6673" },
})
