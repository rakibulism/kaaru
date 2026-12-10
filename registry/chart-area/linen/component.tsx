"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { AreaChartProps } from "../_contract"

const H = 220
const PAD = { start: 40, end: 12, top: 14, bottom: 24 }

/** Blue in front, clay behind; each fills to the floor with a soft wash of its own color. */
const SERIES = [
  { color: "#3284F6", width: 2, wash: 0.12 },
  { color: "#DDA991", width: 1.6, wash: 0.18 },
]

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })
const int = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })

function useWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(640)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, w] as const
}

/**
 * Areas from a zero floor on a quiet frame: a soft gridline at the top and middle, the middle level labelled
 * in ink, an axis hairline at the floor. Each series is a line over a soft wash of its color; the latest
 * point of the lead series is a dot. Pointing or arrowing through drops a dashed rule and a small white card.
 */
export function AreaChart({ title, subtitle, labels, series, unit = "", total }: AreaChartProps) {
  const [wrap, W] = useWidth()
  const [hot, setHot] = useState<number | null>(null)
  const descId = useId()
  const n = labels.length
  const all = series.flatMap((sr) => sr.values)
  const lo = 0
  // Round the top to a tidy step so the labels read cleanly.
  const rawHi = Math.max(...all) * 1.04 || 1
  const unitStep = Math.pow(10, Math.floor(Math.log10(rawHi))) / 2
  const hi = Math.ceil(rawHi / unitStep) * unitStep
  const mid = (lo + hi) / 2
  const iw = W - PAD.start - PAD.end
  const ih = H - PAD.top - PAD.bottom
  const fx = (i: number) => PAD.start + (n > 1 ? (i / (n - 1)) * iw : iw / 2)
  const fy = (v: number) => PAD.top + (1 - (Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo || 1)) * ih
  const line = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"}${fx(i).toFixed(1)} ${fy(v).toFixed(1)}`).join(" ")
  const lead = series[0]?.values ?? []
  const area = (vals: number[]) => `${line(vals)} L${fx(vals.length - 1).toFixed(1)} ${fy(lo).toFixed(1)} L${fx(0).toFixed(1)} ${fy(lo).toFixed(1)} Z`
  const last = n - 1
  const fmt = (v: number) => `${compact.format(v)}${unit}`
  // First, middle and last label, plus more when the chart is wide enough.
  const step = Math.max(1, Math.ceil(n / Math.max(3, Math.floor(W / 84))))
  const xTicks = labels.map((_, i) => i).filter((i) => i === 0 || i === last || i % step === 0)

  const pick = (clientX: number) => {
    const r = wrap.current?.getBoundingClientRect()
    if (!r || n < 2) return
    const x = ((clientX - r.left) / r.width) * W
    setHot(Math.max(0, Math.min(last, Math.round(((x - PAD.start) / iw) * last))))
  }

  const hx = hot !== null ? fx(hot) : 0
  // The card hangs beside the rule, on the side with more room.
  const cardSide = hx > W * 0.55 ? "before" : "after"

  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.headText)}>
          <h2 {...stylex.props(s.title)}>{title}</h2>
          <p {...stylex.props(s.subtitle)}>{subtitle}</p>
        </div>
        {total ? <p {...stylex.props(s.insight)}>{total}</p> : null}
      </header>
      <div {...stylex.props(s.body)}>
        <div
          ref={wrap}
          tabIndex={0}
          role="img"
          aria-label={`${title}. ${series.map((sr) => `${sr.label}: ${fmt(sr.values[last] ?? 0)} at ${labels[last]}`).join("; ")}. Use the arrow keys to read each point.`}
          aria-describedby={descId}
          onPointerMove={(e) => pick(e.clientX)}
          onPointerLeave={() => setHot(null)}
          onBlur={() => setHot(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") setHot((v) => Math.min(last, (v ?? last) + 1))
            if (e.key === "ArrowLeft") setHot((v) => Math.max(0, (v ?? last) - 1))
            if (e.key === "Home") setHot(0)
            if (e.key === "End") setHot(last)
            if (e.key === "Escape") setHot(null)
          }}
          {...stylex.props(s.plot)}
        >
          <svg viewBox={`0 0 ${W} ${H}`} aria-hidden {...stylex.props(s.svg)}>
            <line x1={PAD.start} x2={W - PAD.end} y1={fy(hi)} y2={fy(hi)} {...stylex.props(s.grid)} />
            <line x1={PAD.start} x2={W - PAD.end} y1={fy(mid)} y2={fy(mid)} {...stylex.props(s.grid)} />
            <line x1={PAD.start} x2={W - PAD.end} y1={fy(lo)} y2={fy(lo)} {...stylex.props(s.axis)} />
            <text x={PAD.start - 8} y={fy(hi)} dy="0.32em" textAnchor="end" {...stylex.props(s.tick)}>
              {fmt(hi)}
            </text>
            <text x={PAD.start - 8} y={fy(mid)} dy="0.32em" textAnchor="end" {...stylex.props(s.tick, s.tickStrong)}>
              {fmt(mid)}
            </text>
            <text x={PAD.start - 8} y={fy(lo)} dy="0.32em" textAnchor="end" {...stylex.props(s.tick)}>
              {fmt(lo)}
            </text>

            {series
              .map((sr, k) => ({ sr, k }))
              .reverse()
              .map(({ sr, k }) => (
                <path key={`${sr.id}-wash`} d={area(sr.values)} fill={SERIES[k % SERIES.length].color} fillOpacity={SERIES[k % SERIES.length].wash} />
              ))}
            {series
              .map((sr, k) => ({ sr, k }))
              .reverse()
              .map(({ sr, k }) => (
                <path
                  key={sr.id}
                  d={line(sr.values)}
                  fill="none"
                  stroke={SERIES[k % SERIES.length].color}
                  strokeWidth={SERIES[k % SERIES.length].width}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              ))}
            {lead.length ? <circle cx={fx(last)} cy={fy(lead[last])} r={3} fill={SERIES[0].color} /> : null}

            {hot !== null ? (
              <>
                <line x1={hx} x2={hx} y1={PAD.top - 4} y2={fy(lo)} {...stylex.props(s.rule)} />
                {series.map((sr, k) => (
                  <circle key={sr.id} cx={hx} cy={fy(sr.values[hot] ?? 0)} r={4} fill={SERIES[k % SERIES.length].color} {...stylex.props(s.hotDot)} />
                ))}
              </>
            ) : null}

            {xTicks.map((i) => (
              <text key={i} x={fx(i)} y={H - 6} textAnchor={i === 0 ? "start" : i === last ? "end" : "middle"} {...stylex.props(s.tick)}>
                {labels[i]}
              </text>
            ))}
          </svg>

          {hot !== null ? (
            <span aria-hidden {...stylex.props(s.pin)} style={{ left: `${(hx / W) * 100}%` }}>
              <span {...stylex.props(s.tip, cardSide === "before" ? s.tipBefore : s.tipAfter)}>
                <span {...stylex.props(s.tipHead)}>{labels[hot]}</span>
                {series.map((sr, k) => (
                  <span key={sr.id} {...stylex.props(s.tipRow)}>
                    <span {...stylex.props(s.swatch)} style={{ backgroundColor: SERIES[k % SERIES.length].color }} />
                    <span {...stylex.props(s.tipLabel)}>{sr.label}</span>
                    <b {...stylex.props(s.tipValue)}>
                      {int.format(sr.values[hot] ?? 0)}
                      {unit}
                    </b>
                  </span>
                ))}
              </span>
            </span>
          ) : null}
        </div>

        <ul id={descId} {...stylex.props(s.legend)}>
          {series.map((sr, k) => (
            <li key={sr.id} {...stylex.props(s.key)}>
              <span {...stylex.props(s.keyLine)} style={{ backgroundColor: SERIES[k % SERIES.length].color }} />
              {sr.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const rise = stylex.keyframes({ "0%": { opacity: 0 }, "100%": { opacity: 1 } })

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
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12, paddingTop: 18, paddingInline: 20 },
  headText: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0, flexGrow: 1, flexBasis: 0 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, color: "#2A3342", letterSpacing: "-0.01em", lineHeight: 1.3 },
  subtitle: { margin: 0, fontSize: 12.5, color: "#6E7480", lineHeight: 1.4 },
  insight: { margin: 0, fontSize: 20, fontWeight: 500, color: "#2A3342", letterSpacing: "-0.02em", lineHeight: 1.2, fontVariantNumeric: "tabular-nums" },
  body: { display: "flex", flexDirection: "column", gap: 10, padding: 20, paddingTop: 18 },
  plot: {
    position: "relative",
    minWidth: 0,
    cursor: "crosshair",
    borderRadius: 6,
    outline: { default: "none", ":focus-visible": "2px solid rgba(29,81,141,0.35)" },
    outlineOffset: 4,
  },
  svg: { display: "block", width: "100%", height: "auto", overflow: "visible" },
  grid: { stroke: "rgba(42,51,66,0.04)", strokeWidth: 1 },
  axis: { stroke: "rgba(42,51,66,0.075)", strokeWidth: 1 },
  tick: { fill: "#6E7480", fontSize: 10.5, fontFamily: "inherit", fontVariantNumeric: "tabular-nums" },
  tickStrong: { fill: "#2A3342", fontWeight: 500 },
  rule: { stroke: "#2A3342", strokeWidth: 1, strokeDasharray: "2 2", opacity: 0.5 },
  hotDot: { stroke: "#FFFFFF", strokeWidth: 1.5 },
  pin: { position: "absolute", top: 0, width: 0, pointerEvents: "none", zIndex: 2 },
  tip: {
    position: "absolute",
    top: 0,
    display: "grid",
    gap: 4,
    paddingBlock: 8,
    paddingInline: 11,
    width: "max-content",
    maxWidth: 240,
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.11)",
    backgroundColor: "#FFFFFF",
    animationName: { default: rise, "@media (prefers-reduced-motion: reduce)": "none" },
    animationDuration: "140ms",
  },
  tipAfter: { left: 10 },
  tipBefore: { right: 10 },
  tipHead: { fontSize: 12, fontWeight: 600, color: "#2A3342" },
  tipRow: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#5E6673" },
  tipLabel: { flexGrow: 1 },
  tipValue: { fontWeight: 600, color: "#2A3342", fontVariantNumeric: "tabular-nums", marginInlineStart: 10 },
  swatch: { width: 8, height: 8, borderRadius: 2, flexShrink: 0 },
  legend: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 14, fontSize: 12, color: "#5E6673" },
  key: { display: "inline-flex", alignItems: "center", gap: 6 },
  keyLine: { width: 10, height: 10, borderRadius: 2 },
})
