"use client"

import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

export function Tabs({ items, value, onChange, label }: TabsProps) {
  const move = (dir: number) => {
    const i = items.findIndex((t) => t.id === value)
    const next = items[(i + dir + items.length) % items.length]
    if (next) onChange(next.id)
  }
  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1)
        if (e.key === "ArrowLeft") move(-1)
      }}
      {...stylex.props(styles.group)}
    >
      {items.map((it) => {
        const on = it.id === value
        return (
          <button
            key={it.id}
            type="button"
            role="tab"
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(it.id)}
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
    padding: 3,
    maxWidth: "100%",
    overflowX: "auto",
    scrollbarWidth: "none",
    backgroundColor: "#EEF0F4",
    borderRadius: 999,
    fontFamily: "inherit",
  },
  item: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 32,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#E3E6EC" },
    color: "#5F646C",
    font: "inherit",
    fontSize: 13,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineOffset: 2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  on: { backgroundColor: { default: "#0B0D0E", ":hover": "#0B0D0E" }, color: "#FFFFFF", fontWeight: 500 },
  count: { fontSize: 12, color: "#9AA0A8", fontVariantNumeric: "tabular-nums", fontWeight: 400 },
  countOn: { color: "#C9CED6" },
})
