"use client"

import { useRef, type KeyboardEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TabsProps } from "../_contract"

/** A frosted pill track with the selected tab filled near-black; counts sit beside each label. */
export function Tabs({ items, value, onChange, label }: TabsProps) {
  const list = useRef<HTMLDivElement>(null)

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const i = items.findIndex((t) => t.id === value)
    let next = -1
    if (event.key === "ArrowRight") next = (i + 1) % items.length
    if (event.key === "ArrowLeft") next = (i - 1 + items.length) % items.length
    if (event.key === "Home") next = 0
    if (event.key === "End") next = items.length - 1
    if (next === -1) return
    event.preventDefault()
    onChange(items[next].id)
    list.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus()
  }

  return (
    <div {...stylex.props(styles.scroller)}>
      <div ref={list} role="tablist" aria-label={label} onKeyDown={onKeyDown} {...stylex.props(styles.track)}>
        {items.map((t) => {
          const on = t.id === value
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              onClick={() => onChange(t.id)}
              {...stylex.props(styles.tab, on && styles.on)}
            >
              <span>{t.label}</span>
              {t.count !== undefined ? (
                <span {...stylex.props(styles.count, on && styles.countOn)}>{t.count.toLocaleString("en-US")}</span>
              ) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}

const styles = stylex.create({
  scroller: { maxWidth: "100%", overflowX: "auto", scrollbarWidth: "none", fontFamily: "inherit" },
  track: {
    display: "inline-flex",
    gap: 2,
    padding: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E1E2E4",
    backgroundColor: "rgba(255,255,255,.66)",
    backdropFilter: "blur(14px)",
  },
  tab: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    flexShrink: 0,
    minHeight: 40,
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#F3F3F4" },
    color: "#5F6267",
    font: "inherit",
    fontSize: 14,
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.97)" },
    transitionProperty: "background-color, color, transform",
    transitionDuration: "140ms",
  },
  on: { backgroundColor: { default: "#151515", ":hover": "#2C2C2C" }, color: "#FFFFFF" },
  count: { fontSize: 12, fontWeight: 600, color: "#9A9DA2", fontVariantNumeric: "tabular-nums" },
  countOn: { color: "#EDF25C" },
})
