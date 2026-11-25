"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps } from "../_contract"

const TONES = ["#2E7F70", "#BA6519", "#9DBDB0", "#FDC985", "rgba(60,70,40,0.28)", "#1E2812"]
const R = 15.915 // circumference = 100

/** A thick ring on a faint olive track in teal and burnt orange, the total set in its middle, a legend carrying the numbers. */
export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const total = segments.reduce((a, b) => a + b.value, 0) || 1
  const pct = (v: number) => (v / total) * 100
  let offset = 25
  const h = hover !== null ? segments[hover] : null
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.body)}>
        <svg
          width={148}
          height={148}
          viewBox="0 0 42 42"
          role="img"
          aria-label={`${title}: ${segments.map((s) => `${s.label} ${Math.round(pct(s.value))}%`).join(", ")}`}
          {...stylex.props(styles.svg)}
        >
          <circle cx="21" cy="21" r={R} fill="none" stroke="rgba(60,70,40,0.12)" strokeWidth={5} />
          {segments.map((s, i) => {
            const p = pct(s.value)
            const el = (
              <circle
                key={s.label}
                cx="21"
                cy="21"
                r={R}
                fill="none"
                stroke={TONES[i % TONES.length]}
                strokeWidth={5}
                strokeDasharray={`${p} ${100 - p}`}
                strokeDashoffset={offset}
                onPointerEnter={() => setHover(i)}
                onPointerLeave={() => setHover(null)}
                {...stylex.props(styles.seg, hover !== null && hover !== i && styles.dim)}
              />
            )
            offset -= p
            return el
          })}
          <text x="21" y="21.6" textAnchor="middle" {...stylex.props(styles.center)}>
            {h ? `${Math.round(pct(h.value))}%` : centerValue}
          </text>
          <text x="21" y="26" textAnchor="middle" {...stylex.props(styles.centerLabel)}>
            {h ? h.label : centerLabel}
          </text>
        </svg>
        <ul {...stylex.props(styles.legend)}>
          {segments.map((s, i) => (
            <li
              key={s.label}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
              {...stylex.props(styles.item, hover !== null && hover !== i && styles.dim)}
            >
              <span aria-hidden {...stylex.props(styles.sw)} style={{ backgroundColor: TONES[i % TONES.length] }} />
              <span {...stylex.props(styles.label)}>{s.label}</span>
              <span {...stylex.props(styles.value)}>{s.value.toLocaleString("en-US")}</span>
              <span {...stylex.props(styles.pct)}>{Math.round(pct(s.value))}%</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 20,
    backgroundColor: "#E7EBDE",
    borderRadius: 24,
    color: "#1E2812",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 15, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#545E47" },
  body: { display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" },
  svg: { flexShrink: 0, display: "block" },
  seg: { transitionProperty: "opacity", transitionDuration: "150ms", cursor: "pointer" },
  dim: { opacity: 0.35 },
  center: { fontSize: 6, fontWeight: 600, fontFamily: "inherit", fill: "#1E2812", fontVariantNumeric: "tabular-nums" },
  centerLabel: { fontSize: 3.2, fontFamily: "inherit", fill: "#545E47" },
  legend: { listStyle: "none", margin: 0, padding: 0, display: "grid", flexGrow: 1, flexBasis: 200, minWidth: 0 },
  item: {
    display: "grid",
    gridTemplateColumns: "8px minmax(0, 1fr) auto 40px",
    alignItems: "center",
    gap: 10,
    paddingBlock: 8,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "rgba(60,70,40,0.09)",
    transitionProperty: "opacity",
    transitionDuration: "150ms",
  },
  sw: { width: 8, height: 8, borderRadius: 999 },
  label: { fontSize: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  value: { fontSize: 13, color: "#545E47", fontVariantNumeric: "tabular-nums" },
  pct: { fontSize: 14, fontWeight: 500, textAlign: "right", fontVariantNumeric: "tabular-nums" },
})
