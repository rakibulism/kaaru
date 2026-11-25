"use client"

import { useId, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { curveMonotoneX, line } from "d3-shape"

import type { LineChartProps } from "../_contract"

/*
 * Two smooth hairline curves on dashed gridlines with labels on the left, dots
 * where the lines cross, and a ▼ marker over a dashed guide with a tinted change
 * pill. Hovering a point moves the marker there and shows every series.
 */

const W = 520
const H = 220
const L = 40
const R = 6
const T = 30
const B = 26

/** The first series is the story (green when ahead of the second, red when behind); the second is ink; a third is soft gray. */
const GOOD = "#3ccf55"
const BAD = "#f26a4f"
const OTHER = ["#0f1114", "#868a91"]

function niceStep(span: number) {
  const raw = span / 4
  const mag = 10 ** Math.floor(Math.log10(raw))
  const f = raw / mag
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * mag
}

const short = (v: number) => (Math.abs(v) >= 1000 ? `${+(v / 1000).toFixed(1)}k` : `${+v.toFixed(1)}`)

export function LineChart({ title, subtitle, labels, series, unit = "", insight }: LineChartProps) {
  const id = useId()
  const [hover, setHover] = useState<number | null>(null)
  const n = labels.length
  const all = series.flatMap((s) => s.values)
  const max = Math.max(...all)
  const min = Math.min(...all)
  const step = niceStep(Math.max(max - min, Math.abs(max) * 0.2, 1e-6))
  const bottom = Math.max(min >= 0 ? 0 : -Infinity, Math.floor(min / step) * step - step)
  const top = Math.ceil(max / step) * step
  const ticks: number[] = []
  for (let v = bottom + step; v <= top + step / 1e6; v += step) ticks.push(v)

  const x = (i: number) => L + ((W - L - R) * i) / Math.max(n - 1, 1)
  const y = (v: number) => T + (H - T - B) * (1 - (v - bottom) / (top - bottom))
  const draw = (values: number[]) => line<number>().x((_, i) => x(i)).y(y).curve(curveMonotoneX)(values) ?? ""

  const main = series[0]
  const ref = series[1]
  const sum = (v: number[]) => v.reduce((a, b) => a + b, 0)
  const good = ref ? sum(main.values) >= sum(ref.values) : main.values[n - 1] >= main.values[0]
  const color = (i: number) => (i === 0 ? (good ? GOOD : BAD) : OTHER[i - 1] ?? OTHER[1])

  // Dots where the first two series cross (linear estimate between points).
  const crossings: [number, number][] = []
  if (ref) {
    for (let i = 0; i < n - 1; i++) {
      const d0 = main.values[i] - ref.values[i]
      const d1 = main.values[i + 1] - ref.values[i + 1]
      if (d0 * d1 < 0) {
        const t = d0 / (d0 - d1)
        crossings.push([x(i + t), y(ref.values[i] + (ref.values[i + 1] - ref.values[i]) * t)])
      }
    }
  }

  const at = hover ?? n - 1
  const base = ref ? ref.values[at] : main.values[Math.max(at - 1, 0)]
  const change = base === 0 ? 0 : ((main.values[at] - base) / base) * 100
  const rounded = Math.round(change)
  const changeGood = rounded >= 0
  const pillText = rounded === 0 ? "0%" : `${rounded > 0 ? "+" : "−"}${Math.abs(rounded)}%`
  const pillW = 48
  const mx = x(at)
  const px = Math.min(Math.max(mx - pillW / 2, L), W - R - pillW)
  const band = (W - L - R) / Math.max(n - 1, 1)
  const fmt = (v: number) => `${Math.round(v).toLocaleString("en-US")}${unit}`
  const every = Math.max(1, Math.ceil(n / 6))

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      {insight ? <p {...stylex.props(styles.insight)}>{insight}</p> : null}
      <figure {...stylex.props(styles.fig)}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-d`} onPointerLeave={() => setHover(null)} {...stylex.props(styles.svg)}>
          <desc id={`${id}-d`}>
            {title}.{" "}
            {labels.map((l, i) => `${l}: ${series.map((s) => `${s.label} ${fmt(s.values[i])}`).join(", ")}`).join("; ")}.
          </desc>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} {...stylex.props(styles.grid)} />
              <text x={L - 8} y={y(t) + 3.5} textAnchor="end" {...stylex.props(styles.tick)}>
                {short(t)}
              </text>
            </g>
          ))}
          {labels.map((l, i) =>
            i % every === 0 || i === n - 1 ? (
              <text key={l + i} x={x(i)} y={H - 6} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} {...stylex.props(styles.tick)}>
                {l}
              </text>
            ) : null,
          )}
          {series
            .map((s, i) => ({ s, i }))
            .reverse()
            .map(({ s, i }) => (
              <path key={s.id} d={draw(s.values)} stroke={color(i)} {...stylex.props(styles.line)} />
            ))}

          <line x1={mx} x2={mx} y1={T - 6} y2={y(main.values[at])} {...stylex.props(styles.guide)} />
          <path d={`M${mx - 5},${T - 15} h10 l-5,7 z`} fill="#0f1114" />
          <g transform={`translate(${px}, ${T + 2})`}>
            <rect width={pillW} height={20} rx={10} fill={changeGood ? "rgba(60,207,85,.18)" : "rgba(242,106,79,.16)"} />
            <text x={pillW / 2} y={14} textAnchor="middle" fill={changeGood ? "#16772b" : "#c23a20"} {...stylex.props(styles.pillText)}>
              {pillText}
            </text>
          </g>

          {crossings.map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r={3.2} fill="#0f1114" stroke="#f9f9f9" strokeWidth={1.5} />
          ))}
          {series.map((s, i) => (
            <circle key={s.id} cx={mx} cy={y(s.values[at])} r={i === 0 ? 3.4 : 3} fill={color(i)} stroke="#f9f9f9" strokeWidth={1.5} />
          ))}

          {labels.map((l, i) => (
            <rect key={l + i} x={x(i) - band / 2} y={0} width={band} height={H} fill="transparent" onPointerEnter={() => setHover(i)} />
          ))}
        </svg>
        <div aria-hidden="true" {...stylex.props(styles.tip, hover === null && styles.tipHidden)}>
          {hover !== null ? (
            <>
              <b {...stylex.props(styles.tipDay)}>{labels[hover]}</b> {fmt(main.values[hover])}
              {ref ? <span {...stylex.props(styles.tipMuted)}> vs {fmt(ref.values[hover])}</span> : null}
            </>
          ) : null}
        </div>
        <figcaption {...stylex.props(styles.legend)}>
          {series.map((s, i) => (
            <span key={s.id} {...stylex.props(styles.key)}>
              <i style={{ backgroundColor: color(i) }} {...stylex.props(styles.dot)} /> {s.label}
            </span>
          ))}
        </figcaption>
      </figure>
    </section>
  )
}

const styles = stylex.create({
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 24,
    padding: 20,
    display: "grid",
    gap: 12,
    alignContent: "start",
    minWidth: 0,
    color: "#16191d",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2, paddingTop: 4 },
  title: { margin: 0, fontSize: 17, fontWeight: 400, color: "#0f1114" },
  subtitle: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5d6168" },
  insight: { margin: 0, fontSize: 14, color: "#0f1114" },
  fig: { margin: 0, position: "relative", display: "grid", gap: 8, minWidth: 0 },
  svg: { width: "100%", height: "auto", display: "block", overflow: "visible", touchAction: "pan-y" },
  grid: { stroke: "#d3d6da", strokeWidth: 1, strokeDasharray: "3 4" },
  tick: { fill: "#5d6168", fontSize: 12, fontFamily: "inherit" },
  line: { fill: "none", strokeWidth: 1.6, strokeLinecap: "round" },
  guide: { stroke: "#0f1114", strokeWidth: 1, strokeDasharray: "2 3" },
  pillText: { fontSize: 11.5, fontWeight: 500, fontFamily: "inherit" },
  tip: {
    position: "absolute",
    top: -6,
    right: 0,
    paddingBlock: 4,
    paddingInline: 10,
    borderRadius: 999,
    backgroundColor: "#0f1114",
    color: "#f9f9f9",
    fontSize: 12,
    whiteSpace: "nowrap",
    pointerEvents: "none",
    fontVariantNumeric: "tabular-nums",
    transitionProperty: "opacity",
    transitionDuration: "120ms",
  },
  tipHidden: { opacity: 0 },
  tipDay: { fontWeight: 500 },
  tipMuted: { opacity: 0.75 },
  legend: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, fontSize: 12, color: "#5d6168" },
  key: { display: "inline-flex", alignItems: "center", gap: 6 },
  dot: { width: 6, height: 6, borderRadius: "50%", display: "inline-block" },
})
