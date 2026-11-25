"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const DOTS = 10

/** Each category is a row of ten dots, filled in proportion to the largest value. */
export function BarChart({ title, subtitle, data, unit = "", highlight }: BarChartProps) {
  const [hover, setHover] = useState<string | null>(null)
  const max = Math.max(1, ...data.map((d) => d.value))
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span aria-hidden {...stylex.props(styles.square)} />
          {title}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.list)}>
        {data.map((d) => {
          const on = Math.round((d.value / max) * DOTS)
          const hot = d.label === highlight
          return (
            <li
              key={d.label}
              onPointerEnter={() => setHover(d.label)}
              onPointerLeave={() => setHover(null)}
              {...stylex.props(styles.row, hover !== null && hover !== d.label && styles.dim)}
            >
              <span {...stylex.props(styles.label, hot && styles.labelHot)}>{d.label}</span>
              <span aria-hidden {...stylex.props(styles.dotRow)}>
                {Array.from({ length: DOTS }, (_, k) => (
                  <span key={k} {...stylex.props(styles.dot, k < on && (hot ? styles.dotHot : styles.dotOn))} />
                ))}
              </span>
              <span {...stylex.props(styles.value)}>
                {d.value.toLocaleString("en-US")}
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
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    color: "#1B1A1D",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, display: "flex", alignItems: "center", gap: 10, fontSize: 16, fontWeight: 400, letterSpacing: "-0.01em" },
  square: { width: 16, height: 16, flexShrink: 0, borderRadius: 5, backgroundColor: "#FF6A00" },
  lede: { margin: 0, fontSize: 13, color: "#6B6B70", paddingLeft: 26 },
  list: { display: "grid", listStyle: "none", margin: 0, padding: 0 },
  row: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) auto 64px",
    alignItems: "center",
    gap: 12,
    minHeight: 36,
    fontSize: 14,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "#EEEEEF",
    transitionProperty: "opacity",
    transitionDuration: "140ms",
  },
  dim: { opacity: 0.5 },
  label: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  labelHot: { fontWeight: 500 },
  dotRow: { display: "flex", gap: 3 },
  dot: { width: 6, height: 6, borderRadius: 999, backgroundColor: "#E8E8EA" },
  dotOn: { backgroundColor: "#8E6BD6" },
  dotHot: { backgroundColor: "#FF6A00" },
  value: { textAlign: "right", fontVariantNumeric: "tabular-nums", color: "#6B6B70" },
})
