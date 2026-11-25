"use client"

import { useState, type KeyboardEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

export function BarChart({ title, subtitle, data, unit = "", highlight }: BarChartProps) {
  const [active, setActive] = useState<number | null>(null)
  const n = data.length
  const max = Math.max(...data.map((d) => d.value)) || 1
  const sum = data.reduce((a, d) => a + d.value, 0) || 1

  const clamp = (i: number) => Math.max(0, Math.min(n - 1, i))
  const onKey = (e: KeyboardEvent<HTMLUListElement>) => {
    if (e.key === "ArrowDown") setActive((a) => clamp((a ?? -1) + 1))
    else if (e.key === "ArrowUp") setActive((a) => clamp((a ?? n) - 1))
    else if (e.key === "Escape") setActive(null)
    else return
    e.preventDefault()
  }

  return (
    <section {...stylex.props(styles.root)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>

      <ul
        tabIndex={0}
        aria-label={`${title}. Use the up and down arrow keys to read shares.`}
        onKeyDown={onKey}
        onFocus={() => setActive((a) => a ?? 0)}
        onBlur={() => setActive(null)}
        onPointerLeave={() => setActive(null)}
        {...stylex.props(styles.rows)}
      >
        {data.map((d, i) => {
          const isHi = d.label === highlight
          const isActive = i === active
          return (
            <li key={d.label} onPointerEnter={() => setActive(i)} {...stylex.props(styles.row)}>
              <span {...stylex.props(styles.label, (isHi || isActive) && styles.labelOn)}>{d.label}</span>
              <span {...stylex.props(styles.track)}>
                <svg viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden {...stylex.props(styles.svg)}>
                  <rect x={0} y={0} width={100} height={4} fill="#1f2126" />
                  <rect x={0} y={0} width={(d.value / max) * 100} height={4} fill={isHi ? "#9db4ff" : isActive ? "#7c849c" : "#5b6072"} />
                </svg>
                {isActive ? (
                  <span role="status" {...stylex.props(styles.tip)}>
                    {((d.value / sum) * 100).toFixed(1)}% of total
                  </span>
                ) : null}
              </span>
              <span {...stylex.props(styles.value, isHi && styles.valueHi)}>
                {d.value}
                {unit}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 24,
    padding: 24,
    minWidth: 0,
    backgroundColor: "#17181b",
    borderRadius: 18,
    color: "#ececee",
    fontFamily: "inherit",
  },
  head: { display: "flex", flexDirection: "column", gap: 4 },
  title: { margin: 0, fontSize: 15, fontWeight: 400 },
  subtitle: { margin: 0, fontSize: 12, color: "#8d9098" },
  rows: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: 14,
    outlineOffset: 6,
    outlineColor: "#9db4ff",
    borderRadius: 4,
  },
  row: {
    display: "grid",
    gridTemplateColumns: "40px minmax(0, 1fr) 48px",
    alignItems: "center",
    gap: 14,
    cursor: "default",
  },
  label: { fontSize: 12, color: "#8d9098" },
  labelOn: { color: "#ececee" },
  track: { position: "relative", height: 8, display: "flex", alignItems: "center" },
  svg: { width: "100%", height: 8, display: "block", borderRadius: 4, overflow: "hidden" },
  tip: {
    position: "absolute",
    right: 0,
    bottom: "calc(100% + 6px)",
    padding: "4px 8px",
    backgroundColor: "#1f2126",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#2c2f35",
    borderRadius: 8,
    fontSize: 11,
    color: "#ececee",
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
    pointerEvents: "none",
    zIndex: 1,
  },
  value: { textAlign: "end", fontSize: 14, fontWeight: 300, fontVariantNumeric: "tabular-nums", color: "#a9acb4" },
  valueHi: { color: "#ececee" },
})
