"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps } from "../_contract"

/** Ink, lavender and an ink tint first, as the dashboard draws them; lime, violet and gray for more parts. */
const TONES = ["#0B0B0F", "#C9A2F2", "rgba(11,11,15,.16)", "#90FF00", "#7000FF", "#A3A2AA"]
const R = 15.915 // circumference = 100
const int = new Intl.NumberFormat("en-US")

/** A thick ring on a gray track in a gray tile; the legend beside it carries the numbers. Hover a part to lift it. */
export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const total = segments.reduce((a, b) => a + b.value, 0) || 1
  let offset = 25
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.h2)}>{title}</h2>
        <p {...stylex.props(s.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(s.body)}>
        <svg
          width={132}
          height={132}
          viewBox="0 0 42 42"
          role="img"
          aria-label={`${title}: ${segments.map((x) => `${x.label} ${Math.round((x.value / total) * 100)}%`).join(", ")}`}
          {...stylex.props(s.svg)}
        >
          <circle cx="21" cy="21" r={R} fill="none" stroke="#DCDBE2" strokeWidth={5} />
          {segments.map((sg, i) => {
            const pct = (sg.value / total) * 100
            const el = (
              <circle
                key={sg.label}
                cx="21"
                cy="21"
                r={R}
                fill="none"
                stroke={TONES[i % TONES.length]}
                strokeWidth={hover === i ? 6 : 5}
                strokeDasharray={`${pct} ${100 - pct}`}
                strokeDashoffset={offset}
                onPointerEnter={() => setHover(i)}
                onPointerLeave={() => setHover(null)}
                {...stylex.props(s.seg, hover !== null && hover !== i && s.dim)}
              />
            )
            offset -= pct
            return el
          })}
          <text x="21" y="21.5" textAnchor="middle" {...stylex.props(s.center)}>
            {centerValue}
          </text>
          <text x="21" y="26.5" textAnchor="middle" {...stylex.props(s.centerLabel)}>
            {centerLabel}
          </text>
        </svg>
        <ul {...stylex.props(s.legend)}>
          {segments.map((sg, i) => (
            <li
              key={sg.label}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
              {...stylex.props(s.row, hover !== null && hover !== i && s.rowDim)}
            >
              <span aria-hidden {...stylex.props(s.sw, s.swFill(TONES[i % TONES.length]))} />
              <span {...stylex.props(s.label)}>{sg.label}</span>
              <span {...stylex.props(s.value)}>{int.format(sg.value)}</span>
              <span {...stylex.props(s.pct)}>{((sg.value / total) * 100).toFixed(1)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    minWidth: 0,
    padding: 22,
    backgroundColor: "#E8E7EE",
    borderRadius: 16,
    color: "#0B0B0F",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "grid", gap: 2 },
  h2: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 14, color: "#5E5D63" },
  body: { display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" },
  svg: { display: "block", flexShrink: 0, overflow: "visible" },
  seg: { cursor: "pointer", transitionProperty: "opacity, stroke-width", transitionDuration: "120ms" },
  dim: { opacity: 0.35 },
  center: { fontSize: 6, fontWeight: 600, fontFamily: "inherit", fill: "#0B0B0F", fontVariantNumeric: "tabular-nums" },
  centerLabel: { fontSize: 3.2, fontFamily: "inherit", fill: "#5E5D63" },
  legend: { display: "grid", gap: 8, flexGrow: 1, flexBasis: 180, minWidth: 0, margin: 0, padding: 0, listStyle: "none" },
  row: {
    display: "grid",
    gridTemplateColumns: "8px minmax(0, 1fr) auto 48px",
    alignItems: "center",
    columnGap: 10,
    paddingBlock: 4,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#DCDBE2",
    transitionProperty: "opacity",
    transitionDuration: "120ms",
  },
  rowDim: { opacity: 0.5 },
  sw: { width: 8, height: 8, borderRadius: 2 },
  swFill: (c: string) => ({ backgroundColor: c }),
  label: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  value: { fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  pct: { fontSize: 12, color: "#5E5D63", textAlign: "right", fontVariantNumeric: "tabular-nums" },
})
