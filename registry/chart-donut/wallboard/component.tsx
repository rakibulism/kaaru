"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const TONES = ["#FF7A2E", "#4FB8A1", "#A88BEA", "#D46BE2", "#5B9CEB", "#EDB24A"]

export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const total = segments.reduce((a, b) => a + b.value, 0) || 1
  const lead = hover ?? segments.reduce((best, s, i) => (s.value > segments[best].value ? i : best), 0)
  const leadPct = Math.round((segments[lead].value / total) * 100)
  const r = 15.915
  const gap = 2.2
  let offset = 25
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span aria-hidden {...stylex.props(styles.square)} />
          {title}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.top)}>
        <div {...stylex.props(styles.figure)}>
          <p {...stylex.props(styles.big)}>
            {centerValue}
            <span {...stylex.props(styles.unit)}>/{centerLabel}</span>
          </p>
          <p {...stylex.props(styles.sub)}>
            {leadPct}% {segments[lead].label.toLowerCase()}
          </p>
        </div>
        <div {...stylex.props(styles.ring)}>
          <svg
            width={124}
            height={124}
            viewBox="0 0 42 42"
            role="img"
            aria-label={`${title}: ${segments.map((x) => `${x.label} ${Math.round((x.value / total) * 100)}%`).join(", ")}`}
          >
            <circle cx="21" cy="21" r={r} fill="none" stroke="#333237" strokeWidth={4.2} />
            {segments.map((sl, i) => {
              const pct = (sl.value / total) * 100
              const len = Math.max(0.5, pct - gap)
              const el = (
                <circle
                  key={sl.label}
                  cx="21"
                  cy="21"
                  r={r}
                  fill="none"
                  stroke={TONES[i % TONES.length]}
                  strokeWidth={4.2}
                  strokeLinecap="round"
                  strokeDasharray={`${len} ${100 - len}`}
                  strokeDashoffset={offset}
                  opacity={hover !== null && hover !== i ? 0.3 : 1}
                  {...stylex.props(styles.seg)}
                />
              )
              offset -= pct
              return el
            })}
            <text x="21" y="21" textAnchor="middle" {...stylex.props(styles.center)}>
              {leadPct}%
            </text>
            <text x="21" y="26" textAnchor="middle" {...stylex.props(styles.centerSub)}>
              {segments[lead].label}
            </text>
          </svg>
        </div>
      </div>
      <ul {...stylex.props(styles.legend)}>
        {segments.map((x, i) => (
          <li
            key={x.label}
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
            {...stylex.props(styles.item, hover !== null && hover !== i && styles.dim)}
          >
            <span aria-hidden {...stylex.props(styles.sw, styles.tone(TONES[i % TONES.length]))} />
            <span {...stylex.props(styles.name)}>{x.label}</span>
            <span {...stylex.props(styles.num)}>{x.value.toLocaleString("en-US")}</span>
          </li>
        ))}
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
    backgroundColor: "#1B1A1D",
    borderRadius: 22,
    color: "#FFFFFF",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, display: "flex", alignItems: "center", gap: 10, fontSize: 16, fontWeight: 400, letterSpacing: "-0.01em" },
  square: { width: 16, height: 16, flexShrink: 0, borderRadius: 5, backgroundColor: "#FF6A00" },
  lede: { margin: 0, fontSize: 13, color: "#A3A3A8", paddingLeft: 26 },
  top: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 },
  figure: { display: "grid", gap: 10, minWidth: 0 },
  big: {
    margin: 0,
    fontSize: { default: 52, [PHONE]: 44 },
    fontWeight: 300,
    letterSpacing: "-0.045em",
    lineHeight: 0.95,
    fontVariantNumeric: "tabular-nums",
    overflowWrap: "anywhere",
  },
  unit: { fontSize: 16, fontWeight: 400, letterSpacing: 0, color: "#A3A3A8", marginLeft: 2 },
  sub: { margin: 0, fontSize: 13, color: "#A3A3A8" },
  ring: { flexShrink: 0, padding: 6, borderRadius: 999, backgroundColor: "#2A292D" },
  seg: { transitionProperty: "opacity", transitionDuration: "140ms" },
  center: { fontSize: 6.4, fontWeight: 300, fontFamily: "inherit", fill: "#FFFFFF", letterSpacing: "-0.02em" },
  centerSub: { fontSize: 2.8, fontFamily: "inherit", fill: "#A3A3A8" },
  legend: { display: "grid", listStyle: "none", margin: 0, padding: 0 },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    minHeight: 36,
    fontSize: 14,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "rgba(255,255,255,.08)",
    transitionProperty: "opacity",
    transitionDuration: "140ms",
  },
  dim: { opacity: 0.5 },
  sw: { width: 10, height: 10, borderRadius: 999, flexShrink: 0 },
  tone: (c: string) => ({ backgroundColor: c }),
  name: { flexGrow: 1, color: "#A3A3A8" },
  num: { fontVariantNumeric: "tabular-nums" },
})
