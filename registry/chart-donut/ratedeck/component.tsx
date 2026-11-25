"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps } from "../_contract"

const TONES = ["#327341", "#F04452", "#2F89C8", "#E08414", "#0E1515", "#B9C3C5"]
const R = 15.915 // circumference = 100

/**
 * Share of a whole as a thick ring on a pale track (green, coral, blue, orange), the total in the
 * middle, and a legend beside it with the percent and count. Hovering either side picks a segment.
 */
export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const total = segments.reduce((a, b) => a + b.value, 0) || 1
  let offset = 25
  const arcs = segments.map((sg, i) => {
    const pct = (sg.value / total) * 100
    const arc = { pct, offset, tone: TONES[i % TONES.length] }
    offset -= pct
    return arc
  })
  const pick = hover !== null ? segments[hover] : null
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.headText)}>
        <h2 {...stylex.props(s.title)}>{title}</h2>
        <p {...stylex.props(s.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(s.body)}>
        <svg
          viewBox="0 0 42 42"
          role="img"
          aria-label={`${title}: ${segments.map((x) => `${x.label} ${Math.round((x.value / total) * 100)}%`).join(", ")}`}
          onPointerLeave={() => setHover(null)}
          {...stylex.props(s.svg)}
        >
          <circle cx="21" cy="21" r={R} fill="none" stroke="#E3E9E9" strokeWidth={5} />
          {arcs.map((a, i) => (
            <circle
              key={segments[i].label}
              cx="21"
              cy="21"
              r={R}
              fill="none"
              stroke={a.tone}
              strokeWidth={5}
              strokeDasharray={`${a.pct} ${100 - a.pct}`}
              strokeDashoffset={a.offset}
              onPointerEnter={() => setHover(i)}
              {...stylex.props(s.seg, hover !== null && hover !== i && s.dim)}
            />
          ))}
          <text x="21" y="21" textAnchor="middle" {...stylex.props(s.center)}>
            {pick ? pick.value.toLocaleString("en-US") : centerValue}
          </text>
          <text x="21" y="26" textAnchor="middle" {...stylex.props(s.centerLabel)}>
            {pick ? pick.label.toLowerCase() : centerLabel}
          </text>
        </svg>
        <ul {...stylex.props(s.legend)} onPointerLeave={() => setHover(null)}>
          {segments.map((sg, i) => (
            <li
              key={sg.label}
              tabIndex={0}
              onPointerEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              {...stylex.props(s.item, hover !== null && hover !== i && s.dim)}
            >
              <span aria-hidden {...stylex.props(s.sw, s.tone(TONES[i % TONES.length]))} />
              <span {...stylex.props(s.name)}>{sg.label}</span>
              <span {...stylex.props(s.pct)}>{Math.round((sg.value / total) * 100)}%</span>
              <span {...stylex.props(s.val)}>{sg.value.toLocaleString("en-US")}</span>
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
  body: { display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" },
  svg: { display: "block", width: 160, height: 160, flexShrink: 0, overflow: "visible" },
  seg: { transitionProperty: "opacity", transitionDuration: "150ms", cursor: "default" },
  dim: { opacity: 0.3 },
  center: { fontSize: 6, fontWeight: 600, fill: "#0E1515", fontFamily: "inherit", fontVariantNumeric: "tabular-nums" },
  centerLabel: { fontSize: 3.2, fill: "#556265", fontFamily: "inherit" },
  legend: { display: "grid", flexGrow: 1, flexBasis: 200, minWidth: 0, margin: 0, padding: 0, listStyle: "none" },
  item: {
    display: "grid",
    gridTemplateColumns: "8px minmax(0, 1fr) auto auto",
    alignItems: "center",
    gap: 10,
    paddingBlock: 8,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "#E8EDED",
    transitionProperty: "opacity",
    transitionDuration: "150ms",
    outlineColor: "#006889",
    borderRadius: 2,
  },
  sw: { width: 8, height: 8, borderRadius: 999 },
  tone: (c: string) => ({ backgroundColor: c }),
  name: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  pct: { fontWeight: 500, fontVariantNumeric: "tabular-nums", textAlign: "right" },
  val: { minWidth: 56, fontSize: 13, color: "#556265", fontVariantNumeric: "tabular-nums", textAlign: "right" },
})
