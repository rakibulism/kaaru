"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { WaterfallProps } from "../_contract"

const H = 230
const TOP = 30
const BOTTOM = 14

const num = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })

function useBox() {
  const ref = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ w: 640, rtl: false })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) =>
      setBox({ w: Math.max(240, Math.round(e.contentRect.width)), rtl: getComputedStyle(el).direction === "rtl" }),
    )
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, box] as const
}

/**
 * Start, steps, end. Totals stand on the axis floor, steps float between running levels joined by dashed
 * hairlines; gains are solid blue, losses are outlined. The first total is light blue, later totals deep
 * blue. The axis starts just under the lowest level so small steps stay readable next to large totals.
 * Figures and names are HTML over a measured SVG, so text never stretches. Columns mirror in right-to-left.
 */
export function Waterfall({ title, subtitle, steps, unit = "" }: WaterfallProps) {
  const [wrap, { w: W, rtl }] = useBox()
  const [hot, setHot] = useState<number | null>(null)
  const descId = useId()
  const n = Math.max(1, steps.length)
  const col = W / n
  const bw = Math.min(64, col * 0.56)

  // Running levels before and after each bar.
  let run = 0
  const spans = steps.map((st) => {
    if (st.total) {
      run = st.value
      return { from: 0, to: st.value }
    }
    const from = run
    run += st.value
    return { from, to: run }
  })
  const levels = spans.flatMap((sp, i) => (steps[i].total ? [sp.to] : [sp.from, sp.to]))
  const hi = Math.max(...levels, 0)
  const lo = Math.min(...levels, hi)
  const pad = (hi - lo) * 0.35 || Math.abs(hi) * 0.1 || 1
  const floor = lo >= 0 && lo - pad < 0 ? 0 : lo - pad
  const ceil = hi + pad * 0.3
  const y = (v: number) => TOP + (1 - (v - floor) / (ceil - floor || 1)) * (H - TOP - BOTTOM)
  const x = (i: number) => (rtl ? n - 1 - i : i) * col + (col - bw) / 2

  const fmt = (v: number, step: boolean) => `${step ? (v > 0 ? "+" : v < 0 ? "−" : "") : v < 0 ? "−" : ""}${num.format(Math.abs(v))}${unit}`
  const display = (i: number) => fmt(steps[i].value, !steps[i].total)
  const last = steps.length - 1

  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.title)}>{title}</h2>
        <p {...stylex.props(s.subtitle)}>{subtitle}</p>
      </header>
      <div {...stylex.props(s.body)}>
        <div
          ref={wrap}
          tabIndex={0}
          role="img"
          aria-label={`${title}. ${steps.map((st, i) => `${st.label}: ${display(i)}`).join("; ")}. Use the arrow keys to read each step.`}
          aria-describedby={descId}
          onPointerLeave={() => setHot(null)}
          onBlur={() => setHot(null)}
          onKeyDown={(e) => {
            const fwd = rtl ? "ArrowLeft" : "ArrowRight"
            const back = rtl ? "ArrowRight" : "ArrowLeft"
            if (e.key === fwd) setHot((v) => Math.min(last, v === null ? 0 : v + 1))
            if (e.key === back) setHot((v) => Math.max(0, v === null ? last : v - 1))
            if (e.key === "Home") setHot(0)
            if (e.key === "End") setHot(last)
            if (e.key === "Escape") setHot(null)
          }}
          {...stylex.props(s.plot)}
        >
          <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden {...stylex.props(s.svg)}>
            <line x1={0} x2={W} y1={y(floor)} y2={y(floor)} {...stylex.props(s.axis)} />
            {steps.map((st, i) => {
              const sp = spans[i]
              const lower = st.total ? floor : Math.min(sp.from, sp.to)
              const upper = st.total ? sp.to : Math.max(sp.from, sp.to)
              const y1 = y(upper)
              const h = Math.max(1.5, y(lower) - y1)
              const gain = st.value >= 0
              const next = spans[i + 1]
              return (
                <g key={`${st.label}-${i}`} onPointerEnter={() => setHot(i)}>
                  <rect x={x(i) - (col - bw) / 2} y={0} width={col} height={H} fill="transparent" />
                  <rect
                    x={x(i)}
                    y={y1}
                    width={bw}
                    height={h}
                    rx={2}
                    {...stylex.props(
                      st.total ? (i === 0 ? s.barPlan : s.barActual) : gain ? s.barGain : s.barLoss,
                      hot !== null && hot !== i && s.barQuiet,
                    )}
                  />
                  {next ? (
                    <line
                      x1={rtl ? x(i) : x(i) + bw}
                      x2={rtl ? x(i + 1) + bw : x(i + 1)}
                      y1={y(sp.to)}
                      y2={y(sp.to)}
                      {...stylex.props(s.connector)}
                    />
                  ) : null}
                </g>
              )
            })}
          </svg>

          {steps.map((st, i) => {
            const sp = spans[i]
            const upper = st.total ? sp.to : Math.max(sp.from, sp.to)
            return (
              <span
                key={`v-${st.label}-${i}`}
                aria-hidden
                {...stylex.props(s.value, st.total && s.valueTotal, hot === i && s.valueHot)}
                style={{ left: `${((x(i) + bw / 2) / W) * 100}%`, top: y(upper) - 20 }}
              >
                {display(i)}
              </span>
            )
          })}

          {hot !== null && steps[hot] && !steps[hot].total ? (
            <span aria-hidden {...stylex.props(s.pin)} style={{ left: `${((x(hot) + bw / 2) / W) * 100}%`, top: y(Math.min(spans[hot].from, spans[hot].to)) + 8 }}>
              <span {...stylex.props(s.tip, x(hot) + bw / 2 > W * 0.6 ? s.tipBefore : x(hot) + bw / 2 < W * 0.4 ? s.tipAfter : s.tipMid)}>
                <span {...stylex.props(s.tipHead)}>{steps[hot].label}</span>
                <span {...stylex.props(s.tipRow)}>
                  {fmt(spans[hot].from, false)} → <b {...stylex.props(s.tipValue)}>{fmt(spans[hot].to, false)}</b>
                </span>
              </span>
            </span>
          ) : null}
        </div>

        <ol id={descId} {...stylex.props(s.cats)} style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {steps.map((st, i) => (
            <li key={`c-${st.label}-${i}`} {...stylex.props(s.cat, (st.total || hot === i) && s.catStrong)}>
              {st.label}
            </li>
          ))}
        </ol>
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
  head: { display: "flex", flexDirection: "column", gap: 2, paddingTop: 18, paddingInline: 20 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, color: "#2A3342", letterSpacing: "-0.01em", lineHeight: 1.3 },
  subtitle: { margin: 0, fontSize: 12.5, color: "#6E7480", lineHeight: 1.4 },
  body: { display: "flex", flexDirection: "column", gap: 8, padding: 20, paddingTop: 12 },
  plot: {
    position: "relative",
    minWidth: 0,
    borderRadius: 6,
    outline: { default: "none", ":focus-visible": "2px solid rgba(29,81,141,0.35)" },
    outlineOffset: 4,
  },
  svg: { display: "block", width: "100%", height: H, overflow: "visible" },
  axis: { stroke: "rgba(42,51,66,0.11)", strokeWidth: 1 },
  connector: { stroke: "rgba(42,51,66,0.11)", strokeWidth: 1, strokeDasharray: "3 3" },
  barPlan: { fill: "#B7D3FC", transitionProperty: "opacity", transitionDuration: "160ms" },
  barActual: { fill: "#1D518D", transitionProperty: "opacity", transitionDuration: "160ms" },
  barGain: { fill: "#3284F6", transitionProperty: "opacity", transitionDuration: "160ms" },
  barLoss: { fill: "#FFFFFF", stroke: "#3284F6", strokeWidth: 1.5, transitionProperty: "opacity", transitionDuration: "160ms" },
  barQuiet: { opacity: 0.35 },
  value: {
    position: "absolute",
    transform: "translateX(-50%)",
    fontSize: 12,
    lineHeight: "14px",
    fontWeight: 500,
    color: "#5E6673",
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
    pointerEvents: "none",
  },
  valueTotal: { color: "#2A3342" },
  valueHot: { color: "#2A3342", fontWeight: 600 },
  pin: { position: "absolute", width: 0, display: "flex", justifyContent: "center", pointerEvents: "none", zIndex: 2 },
  tip: {
    position: "absolute",
    top: 0,
    display: "grid",
    gap: 2,
    paddingBlock: 8,
    paddingInline: 11,
    width: "max-content",
    maxWidth: 220,
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.11)",
    backgroundColor: "#FFFFFF",
    animationName: { default: rise, "@media (prefers-reduced-motion: reduce)": "none" },
    animationDuration: "140ms",
  },
  tipMid: { position: "static", flexShrink: 0 },
  tipAfter: { left: -12 },
  tipBefore: { right: -12 },
  tipHead: { fontSize: 12, fontWeight: 600, color: "#2A3342" },
  tipRow: { fontSize: 12, color: "#5E6673", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  tipValue: { fontWeight: 600, color: "#2A3342" },
  cats: { listStyle: "none", margin: 0, padding: 0, display: "grid" },
  cat: {
    fontSize: 12,
    lineHeight: 1.3,
    color: "#5E6673",
    textAlign: "center",
    paddingInline: 2,
    minWidth: 0,
    overflowWrap: "anywhere",
    textWrap: "balance",
  },
  catStrong: { color: "#2A3342", fontWeight: 500 },
})
