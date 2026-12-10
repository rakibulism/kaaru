"use client"

import { useEffect, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const H = 230
const TOP = 26
const BOTTOM = 34

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })

/**
 * Columns drawn the way a plan-to-actual bridge draws its totals: each stands on one axis hairline with
 * its figure printed above and its name below. The column the story is about is solid blue; the
 * rest are outlined in it, so the eye lands on one bar without any color but the chart's own.
 */
export function BarChart({ title, subtitle, data, unit = "", highlight }: BarChartProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [W, setW] = useState(640)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const n = data.length || 1
  const max = Math.max(...data.map((d) => d.value), 0) || 1
  const ceil = max * 1.08
  const col = W / n
  const bw = Math.min(64, col * 0.56)
  const y = (v: number) => TOP + (1 - v / ceil) * (H - TOP - BOTTOM)
  const x = (i: number) => i * col + (col - bw) / 2
  const narrow = col < 44

  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.title)}>{title}</h2>
        <p {...stylex.props(s.subtitle)}>{subtitle}</p>
      </header>
      <div {...stylex.props(s.body)}>
        <div ref={ref} {...stylex.props(s.plot)}>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`${title}. ${data.map((d) => `${d.label}: ${compact.format(d.value)}${unit}`).join("; ")}${highlight ? `. ${highlight} is highlighted.` : ""}`}
            {...stylex.props(s.svg)}
          >
            <line x1={0} x2={W} y1={y(0)} y2={y(0)} {...stylex.props(s.axis)} />
            {data.map((d, i) => {
              const on = d.label === highlight
              const y1 = y(d.value)
              const h = Math.max(1.5, y(0) - y1)
              return (
                <g key={d.label}>
                  <rect
                    x={x(i) + (on ? 0 : 0.75)}
                    y={y1 + (on ? 0 : 0.75)}
                    width={on ? bw : bw - 1.5}
                    height={on ? h : Math.max(0, h - 0.75)}
                    rx={2}
                    {...stylex.props(on ? s.barOn : s.bar)}
                  />
                  <text x={x(i) + bw / 2} y={y1 - 7} textAnchor="middle" {...stylex.props(s.value, on && s.valueOn, narrow && s.small)}>
                    {compact.format(d.value)}
                    {unit}
                  </text>
                  <text x={x(i) + bw / 2} y={H - 12} textAnchor="middle" {...stylex.props(s.cat, on && s.catOn, narrow && s.small)}>
                    {d.label}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
        {highlight ? (
          <ul aria-hidden {...stylex.props(s.legend)}>
            <li {...stylex.props(s.key)}>
              <span {...stylex.props(s.swatch, s.swatchOn)} />
              {highlight}
            </li>
            <li {...stylex.props(s.key)}>
              <span {...stylex.props(s.swatch)} />
              Others
            </li>
          </ul>
        ) : null}
      </div>
    </section>
  )
}

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    boxSizing: "border-box",
    minWidth: 0,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.075)",
    backgroundColor: "#FFFFFF",
    color: "#2A3342",
    fontFamily: "inherit",
  },
  head: { display: "flex", flexDirection: "column", gap: 2, paddingTop: 18, paddingInline: 20 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, color: "#2A3342", letterSpacing: "-0.01em", lineHeight: 1.3 },
  subtitle: { margin: 0, fontSize: 12.5, color: "#6E7480", lineHeight: 1.4 },
  body: { display: "flex", flexDirection: "column", gap: 12, padding: 20, paddingTop: 14 },
  plot: { minWidth: 0 },
  svg: { display: "block", width: "100%", height: "auto", overflow: "visible" },
  axis: { stroke: "rgba(42,51,66,0.11)", strokeWidth: 1 },
  bar: { fill: "#FFFFFF", stroke: "#3284F6", strokeWidth: 1.5 },
  barOn: { fill: "#3284F6" },
  value: { fill: "#5E6673", fontSize: 12, fontWeight: 500, fontFamily: "inherit", fontVariantNumeric: "tabular-nums" },
  valueOn: { fill: "#2A3342", fontWeight: 600 },
  cat: { fill: "#5E6673", fontSize: 12, fontFamily: "inherit" },
  catOn: { fill: "#2A3342", fontWeight: 600 },
  small: { fontSize: 10 },
  legend: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 14, fontSize: 12, color: "#5E6673" },
  key: { display: "inline-flex", alignItems: "center", gap: 6 },
  swatch: { display: "block", flexShrink: 0, width: 10, height: 10, borderRadius: 2, borderWidth: 1.5, borderStyle: "solid", borderColor: "#3284F6", backgroundColor: "#FFFFFF", boxSizing: "border-box" },
  swatchOn: { backgroundColor: "#3284F6" },
})
