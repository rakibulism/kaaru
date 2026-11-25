"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const DOTS = 20

/**
 * Categories as rows of dots on a paper card: each bar is a row of twenty 4px dots, filled in ink up to
 * its share of the largest value, the highlighted row in coral. Hovering a row dims the others.
 */
export function BarChart({ title, subtitle, data, unit, highlight }: BarChartProps) {
  const [hover, setHover] = useState<string | null>(null)
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.headText)}>
        <h2 {...stylex.props(s.title)}>{title}</h2>
        <p {...stylex.props(s.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(s.list)} onPointerLeave={() => setHover(null)}>
        {data.map((d) => {
          const on = Math.max(1, Math.round((d.value / max) * DOTS))
          const strong = d.label === highlight
          const dim = hover !== null && hover !== d.label
          return (
            <li
              key={d.label}
              tabIndex={0}
              onPointerEnter={() => setHover(d.label)}
              onFocus={() => setHover(d.label)}
              onBlur={() => setHover(null)}
              {...stylex.props(s.row, dim && s.dim)}
            >
              <span {...stylex.props(s.label, strong && s.labelStrong)}>{d.label}</span>
              <span aria-hidden {...stylex.props(s.dots)}>
                {Array.from({ length: DOTS }, (_, i) => (
                  <span key={i} {...stylex.props(s.dot, i < on && (strong ? s.coral : s.ink))} />
                ))}
              </span>
              <span {...stylex.props(s.value)}>
                {d.value.toLocaleString("en-US")}
                {unit ? <span {...stylex.props(s.unit)}>{unit}</span> : null}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 20,
    borderRadius: 22,
    backgroundColor: "#F9FAFA",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E8EDED",
    color: "#0E1515",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#556265" },
  list: { display: "grid", margin: 0, padding: 0, listStyle: "none" },
  row: {
    display: "grid",
    gridTemplateColumns: "minmax(40px, 1fr) auto minmax(56px, auto)",
    alignItems: "center",
    gap: 14,
    paddingBlock: 10,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "#E8EDED",
    transitionProperty: "opacity",
    transitionDuration: "150ms",
    outlineColor: "#006889",
    borderRadius: 2,
  },
  dim: { opacity: 0.35 },
  label: { fontSize: 14, color: "#0E1515", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  labelStrong: { fontWeight: 500 },
  dots: { display: "flex", gap: 3, alignItems: "center" },
  dot: { width: 4, height: 4, borderRadius: 999, backgroundColor: "#D5DDDD", flexShrink: 0 },
  ink: { backgroundColor: "#0E1515" },
  coral: { backgroundColor: "#F04452" },
  value: { fontSize: 14, textAlign: "right", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  unit: { marginLeft: 2, color: "#556265" },
})
