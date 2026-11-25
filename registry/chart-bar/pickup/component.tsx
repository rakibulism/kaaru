"use client"

import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const W = 640
const H = 300
const PAD = { top: 14, right: 6, bottom: 34, left: 44 }
/** Fine comb lines per bucket. */
const COMB = 4
const BAR = 5

/** Hairline capsule bars over a fine vertical comb on frosted glass; the called-out bar is orange. */
export function BarChart({ title, subtitle, data, unit, highlight }: BarChartProps) {
  const values = data.map((d) => d.value)
  const max = Math.max(4, ...values)
  const step = Math.ceil(max / 4)
  const top = step * 4
  const innerW = W - PAD.left - PAD.right
  const innerH = H - PAD.top - PAD.bottom
  const slot = innerW / Math.max(1, data.length)
  const fmt = (v: number) => `${v.toLocaleString("en-US")}${unit ?? ""}`
  const tickFmt = (v: number) => (v >= 1000 ? `${Math.round(v / 100) / 10}k` : String(v))

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <figure {...stylex.props(styles.figure)}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}: ${data.map((d) => `${d.label} ${fmt(d.value)}`).join(", ")}`} {...stylex.props(styles.svg)}>
          {Array.from({ length: data.length * COMB + 1 }, (_, i) => {
            const x = PAD.left + (slot / COMB) * i
            return <line key={`c${i}`} x1={x} x2={x} y1={PAD.top} y2={PAD.top + innerH} stroke="rgba(31,32,29,.09)" strokeWidth={1} opacity={0.7} />
          })}
          {[0, 2, 4].map((i) => {
            const y = PAD.top + innerH - (innerH * i) / 4
            return (
              <text key={i} x={PAD.left - 10} y={y + 4} textAnchor="end" {...stylex.props(styles.tick)}>
                {tickFmt(step * i)}
              </text>
            )
          })}
          {data.map((d, i) => {
            const h = (innerH * d.value) / top
            const x = PAD.left + slot * i + slot / 2 - BAR / 2
            const on = d.label === highlight && d.value > 0
            return (
              <g key={d.label}>
                <rect x={x} y={PAD.top + innerH - h} width={BAR} height={Math.max(h, d.value > 0 ? BAR : 0)} rx={BAR / 2} fill={on ? "#FF6A13" : "#9D9A98"}>
                  <title>{`${d.label}: ${fmt(d.value)}`}</title>
                </rect>
                <text x={x + BAR / 2} y={H - 8} textAnchor="middle" {...stylex.props(styles.tick)}>
                  {d.label}
                </text>
              </g>
            )
          })}
        </svg>
      </figure>
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 22,
    borderRadius: 20,
    backgroundColor: "#F2EEE7",
    backgroundImage:
      "radial-gradient(120% 60% at 0% 0%, rgba(255,255,255,.45) 0%, rgba(255,255,255,0) 60%), linear-gradient(140deg, rgba(255,255,255,.58) 0%, rgba(255,255,255,.38) 100%)",
    backdropFilter: "blur(22px) saturate(1.7)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.9)",
    color: "#1F201D",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#585652" },
  figure: { margin: 0, marginTop: "auto" },
  svg: { display: "block", width: "100%", height: "auto", overflow: "visible" },
  // The SVG scales with its card, so ticks double in viewBox units on phones to stay readable.
  tick: { fill: "#585652", fontSize: { default: 12, "@media (max-width: 767px)": 24 }, fontFamily: "inherit" },
})
