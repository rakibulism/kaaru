"use client"

import { useId, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown02Icon, ArrowUp02Icon } from "@hugeicons/core-free-icons"
import { curveMonotoneX, line } from "d3-shape"

import type { KpiProps } from "../_contract"

/** "2,791" → "2," + "791"; "94.2" → "94" + ".2". The trailing digits go soft, as in the source. */
function split(value: string) {
  const comma = value.lastIndexOf(",")
  if (comma !== -1) return { lead: value.slice(0, comma + 1), tail: value.slice(comma + 1) }
  const dot = value.indexOf(".")
  if (dot !== -1) return { lead: value.slice(0, dot), tail: value.slice(dot) }
  return { lead: value, tail: "" }
}

export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  const up = delta >= 0
  const good = up === upIsGood
  const { lead, tail } = split(value)
  const pct = `${Math.abs(delta).toFixed(1)}%`
  return (
    <article {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{label}</h2>
        <p {...stylex.props(styles.note)}>{comparison}</p>
      </header>
      <p {...stylex.props(styles.figure)}>
        <span {...stylex.props(styles.lead)}>{lead}</span>
        {tail ? <span {...stylex.props(styles.tail)}>{tail}</span> : null}
        {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
        <span
          role="img"
          aria-label={`${up ? "Up" : "Down"} ${pct} ${comparison}`}
          {...stylex.props(styles.dot, good ? styles.dotGood : styles.dotBad)}
        >
          <HugeiconsIcon icon={up ? ArrowUp02Icon : ArrowDown02Icon} size={13} strokeWidth={2.2} aria-hidden="true" />
        </span>
      </p>
      {trend && trend.length > 1 ? <Trend values={trend} good={good} upIsGood={upIsGood} delta={delta} label={label} /> : null}
    </article>
  )
}

const W = 300
const H = 132
const L = 38
const R = 6
const T = 30
const B = 8

function niceStep(span: number) {
  const raw = span / 4
  const mag = 10 ** Math.floor(Math.log10(raw))
  const f = raw / mag
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * mag
}

const short = (v: number) => (Math.abs(v) >= 1000 ? `${+(v / 1000).toFixed(1)}k` : `${+v.toFixed(1)}`)
const signed = (n: number) => (Math.round(n * 10) / 10 === 0 ? "0%" : `${n > 0 ? "+" : "−"}${Math.abs(n).toFixed(1)}%`)

/** One smooth hairline with dashed gridlines, a ▼ marker over a dashed guide and a tinted change pill. */
function Trend({ values, good, upIsGood, delta, label }: { values: number[]; good: boolean; upIsGood: boolean; delta: number; label: string }) {
  const id = useId()
  const [hover, setHover] = useState<number | null>(null)
  const n = values.length
  const max = Math.max(...values)
  const min = Math.min(...values)
  const step = niceStep(Math.max(max - min, Math.abs(max) * 0.05, 1e-6))
  const bottom = Math.floor(min / step) * step - step
  const top = Math.ceil(max / step) * step
  const ticks: number[] = []
  for (let v = bottom + step; v <= top + step / 1e6; v += step) ticks.push(v)

  const x = (i: number) => L + ((W - L - R) * i) / (n - 1)
  const y = (v: number) => T + (H - T - B) * (1 - (v - bottom) / (top - bottom))
  const path = line<number>().x((_, i) => x(i)).y(y).curve(curveMonotoneX)(values) ?? ""

  const at = hover ?? n - 1
  const change = hover === null || hover === 0 ? delta : ((values[at] - values[at - 1]) / (values[at - 1] || 1)) * 100
  const changeGood = Math.round(change * 10) === 0 || change > 0 === upIsGood
  const pillW = 52
  const mx = x(at)
  const px = Math.min(Math.max(mx - pillW / 2, L), W - R - pillW)
  const band = (W - L - R) / (n - 1)

  return (
    <figure {...stylex.props(styles.fig)}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-d`} onPointerLeave={() => setHover(null)} {...stylex.props(styles.svg)}>
        <desc id={`${id}-d`}>
          {label}, last {n} readings: {values.map((v) => short(v)).join(", ")}.
        </desc>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} {...stylex.props(styles.grid)} />
            <text x={L - 8} y={y(t) + 3.5} textAnchor="end" {...stylex.props(styles.tick)}>
              {short(t)}
            </text>
          </g>
        ))}
        <path d={path} {...stylex.props(styles.line, good ? styles.strokeGood : styles.strokeBad)} />
        <line x1={mx} x2={mx} y1={T - 6} y2={y(values[at])} {...stylex.props(styles.guide)} />
        <path d={`M${mx - 5},${T - 15} h10 l-5,7 z`} fill="#0f1114" />
        <g transform={`translate(${px}, ${T + 2})`}>
          <rect width={pillW} height={20} rx={10} fill={changeGood ? "rgba(60,207,85,.18)" : "rgba(242,106,79,.16)"} />
          <text x={pillW / 2} y={14} textAnchor="middle" {...stylex.props(styles.pillText)} fill={changeGood ? "#16772b" : "#c23a20"}>
            {signed(change)}
          </text>
        </g>
        <circle cx={mx} cy={y(values[at])} r={3.4} fill={good ? "#3ccf55" : "#f26a4f"} stroke="#f9f9f9" strokeWidth={1.5} />
        {values.map((_, i) => (
          <rect key={i} x={x(i) - band / 2} y={0} width={band} height={H} fill="transparent" onPointerEnter={() => setHover(i)} />
        ))}
      </svg>
      <div aria-hidden="true" {...stylex.props(styles.tip, hover === null && styles.tipHidden)}>
        {hover !== null ? short(values[hover]) : ""}
      </div>
    </figure>
  )
}

const styles = stylex.create({
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 24,
    padding: 20,
    paddingTop: 18,
    display: "grid",
    gap: 12,
    alignContent: "start",
    minWidth: 0,
    color: "#0f1114",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2, paddingTop: 8 },
  title: { margin: 0, fontSize: 17, fontWeight: 400, color: "#0f1114" },
  note: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5d6168" },
  figure: { margin: 0, display: "flex", alignItems: "center", gap: 2, color: "#0f1114", lineHeight: 1 },
  lead: { fontSize: 44, fontWeight: 300, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" },
  tail: { fontSize: 44, fontWeight: 300, letterSpacing: "-0.03em", color: "#868a91", fontVariantNumeric: "tabular-nums" },
  unit: { fontSize: 20, fontWeight: 300, marginLeft: 2, alignSelf: "flex-end", paddingBottom: 4 },
  dot: {
    display: "inline-grid",
    placeItems: "center",
    width: 22,
    height: 22,
    marginLeft: 10,
    borderRadius: "50%",
    color: "#ffffff",
    flexShrink: 0,
  },
  dotGood: { backgroundColor: "#1f9d3a" },
  dotBad: { backgroundColor: "#e5482c" },
  fig: { margin: 0, position: "relative" },
  svg: { width: "100%", height: "auto", display: "block", overflow: "visible", touchAction: "pan-y" },
  grid: { stroke: "#d3d6da", strokeWidth: 1, strokeDasharray: "3 4" },
  tick: { fill: "#5d6168", fontSize: 12, fontFamily: "inherit" },
  line: { fill: "none", strokeWidth: 1.6, strokeLinecap: "round" },
  strokeGood: { stroke: "#3ccf55" },
  strokeBad: { stroke: "#f26a4f" },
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
})
