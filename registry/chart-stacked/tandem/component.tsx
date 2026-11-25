"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const H = 300
const PAD = { top: 12, right: 44, bottom: 26, left: 0 }
const TOP = 16
const CARD = { w: 200, h: 124 }
/** Ink at the base, a quiet ink tint above, lavender for a third part. */
const FILLS = ["#0B0B0F", "rgba(11,11,15,.16)", "#C9A2F2"]

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })
const int = new Intl.NumberFormat("en-US")

function useWidth(min = 280) {
  const ref = useRef<SVGSVGElement>(null)
  const [w, setW] = useState(720)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(min, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [min])
  return [ref, w] as const
}

function niceMax(v: number) {
  if (v <= 0) return 4
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => n <= x) ?? 10
  return step * p
}

/** Above the point when there's room, otherwise beside it, so the card never runs into the header. */
function placeCard(x: number, y: number, width: number): { left: number; top: number; side: "above" | "right" | "left" } {
  if (y >= CARD.h + 14) return { left: Math.max(CARD.w / 2, Math.min(width - CARD.w / 2, x)), top: y, side: "above" }
  const top = Math.max(CARD.h / 2, y + CARD.h / 2 - 8)
  return x + 16 + CARD.w <= width ? { left: x + 16, top, side: "right" } : { left: x - 16, top, side: "left" }
}

/**
 * Dense thin stacked bars on a hairline grid with the axis on the right. A lime dot marks the latest bar;
 * hovering or arrowing through shows a floating card above the bar, and the rest dim.
 */
export function StackedChart({ title, subtitle, labels, series, unit = "", total }: StackedChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const [ref, W] = useWidth()
  const tableId = useId()
  const n = labels.length
  const now = n - 1
  const focus = hover ?? now
  const sum = (i: number) => series.reduce((a, s) => a + (s.values[i] ?? 0), 0)
  const max = niceMax(Math.max(...labels.map((_, i) => sum(i))) * 1.04)
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / n
  const bw = Math.max(2, Math.min(7, slot * 0.55))
  const rx = Math.min(bw / 2, 2)
  const cx = (i: number) => PAD.left + slot * (i + 0.5)
  const y = (v: number) => PAD.top + ih - (v / max) * ih
  const every = Math.max(1, Math.ceil(n / Math.max(3, Math.floor(W / 96))))
  const fmt = (v: number) => `${compact.format(v)}${unit}`

  const pick = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    setHover(Math.max(0, Math.min(n - 1, Math.floor((clientX - r.left - PAD.left) / slot))))
  }

  const focusTotal = sum(focus)
  const card = placeCard(cx(focus), TOP + y(focusTotal) - 4, W)

  return (
    <section {...stylex.props(s.panel)}>
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.headText)}>
          <h2 {...stylex.props(s.title)}>{title}</h2>
          <p {...stylex.props(s.lede)}>{subtitle}</p>
        </div>
        {total ? <p {...stylex.props(s.total)}>{total}</p> : null}
      </header>
      <div {...stylex.props(s.wrap)}>
        {hover !== null && (
          <div aria-live="polite" {...stylex.props(s.card, s.at(card.left, card.top), s[card.side])}>
            <div {...stylex.props(s.cardHead)}>
              <span>{labels[focus]}</span>
              {focus === now && <span {...stylex.props(s.tag)}>Now</span>}
            </div>
            <p {...stylex.props(s.cardBig)}>
              {int.format(focusTotal)}
              {unit ? <span {...stylex.props(s.unit)}>{unit}</span> : null}
            </p>
            {series.map((sr, k) => (
              <p key={sr.id} {...stylex.props(s.cardRow)}>
                <span aria-hidden {...stylex.props(s.sw, s.swFill(FILLS[k % FILLS.length]))} />
                {sr.label}
                <span {...stylex.props(s.cardVal)}>
                  {int.format(sr.values[focus] ?? 0)}
                  {k === 0 && focusTotal ? ` · ${(((sr.values[focus] ?? 0) / focusTotal) * 100).toFixed(1)}%` : ""}
                </span>
              </p>
            ))}
          </div>
        )}
        <svg
          ref={ref}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`${title}. Use the arrow keys to read each period.`}
          aria-describedby={tableId}
          tabIndex={0}
          onPointerMove={(e) => pick(e.clientX)}
          onPointerLeave={() => setHover(null)}
          onBlur={() => setHover(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") setHover((v) => Math.min(n - 1, (v ?? now) + 1))
            if (e.key === "ArrowLeft") setHover((v) => Math.max(0, (v ?? now) - 1))
            if (e.key === "End") setHover(now)
            if (e.key === "Home") setHover(0)
          }}
          {...stylex.props(s.svg)}
        >
          {[0.5, 1].map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={W - PAD.right + 8} y1={y(t * max)} y2={y(t * max)} {...stylex.props(s.grid)} />
              <text x={W} y={y(t * max) + 4} textAnchor="end" {...stylex.props(s.axis)}>
                {fmt(t * max)}
              </text>
            </g>
          ))}
          <line x1={PAD.left} x2={W - PAD.right + 8} y1={y(0)} y2={y(0)} {...stylex.props(s.grid)} />
          {hover !== null && <line x1={cx(focus)} x2={cx(focus)} y1={0} y2={y(focusTotal) - 6} {...stylex.props(s.cursor)} />}
          {labels.map((label, i) => {
            const dim = hover !== null && hover !== i
            let base = 0
            return (
              <g key={label} {...stylex.props(s.bar, dim && s.dim)}>
                {series.map((sr, k) => {
                  const v = sr.values[i] ?? 0
                  const y0 = y(base)
                  const y1 = y(base + v)
                  base += v
                  const gap = k > 0 ? 1.5 : 0
                  const h = k === 0 ? Math.max(2, y0 - y1) : y0 - y1 - gap
                  if (h <= 0.5) return null
                  return <rect key={sr.id} x={cx(i) - bw / 2} y={y1} width={bw} height={h} rx={rx} fill={FILLS[k % FILLS.length]} />
                })}
              </g>
            )
          })}
          <circle cx={cx(now)} cy={y(sum(now)) - 10} r={4.5} {...stylex.props(s.nowDot)} />
          {labels.map((label, i) =>
            i % every === 0 ? (
              <text key={label} x={cx(i)} y={H - 6} textAnchor={i === 0 ? "start" : "middle"} {...stylex.props(s.axis)}>
                {label}
              </text>
            ) : null,
          )}
        </svg>
        <table id={tableId} {...stylex.props(s.sr)}>
          <caption>{title}</caption>
          <thead>
            <tr>
              <th>Period</th>
              {series.map((sr) => (
                <th key={sr.id}>{sr.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {labels.map((label, i) => (
              <tr key={label}>
                <td>{label}</td>
                {series.map((sr) => (
                  <td key={sr.id}>{int.format(sr.values[i] ?? 0)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul {...stylex.props(s.legend)}>
        {series.map((sr, k) => (
          <li key={sr.id} {...stylex.props(s.legendItem)}>
            <span aria-hidden {...stylex.props(s.sw, s.swFill(FILLS[k % FILLS.length]))} />
            {sr.label}
          </li>
        ))}
      </ul>
    </section>
  )
}

const s = stylex.create({
  panel: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    minWidth: 0,
    padding: 22,
    borderRadius: 16,
    backgroundColor: "#F9F9FB",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#DCDBE2",
    color: "#0B0B0F",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  headText: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 14, color: "#5E5D63" },
  total: { margin: 0, fontSize: 26, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" },
  wrap: { position: "relative", paddingTop: TOP, minWidth: 0 },
  svg: { width: "100%", height: H, display: "block", overflow: "visible", cursor: "crosshair", outlineColor: "#7000FF", outlineOffset: 4 },
  grid: { stroke: "rgba(11,11,15,.1)", strokeWidth: 1 },
  axis: { fill: "#5E5D63", fontSize: 11, fontFamily: "inherit", fontVariantNumeric: "tabular-nums" },
  cursor: { stroke: "#0B0B0F", strokeWidth: 1, strokeDasharray: "3 3" },
  nowDot: { fill: "#90FF00", stroke: "#0B0B0F", strokeWidth: 1.5 },
  bar: { transitionProperty: "opacity", transitionDuration: "120ms" },
  dim: { opacity: 0.35 },
  card: {
    position: "absolute",
    display: "grid",
    gap: 4,
    minWidth: 188,
    paddingBlock: 10,
    paddingInline: 14,
    borderRadius: 12,
    backgroundColor: "#FBFBFD",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#DCDBE2",
    pointerEvents: "none",
    transitionProperty: "left, top",
    transitionDuration: "120ms",
    zIndex: 1,
  },
  at: (left: number, top: number) => ({ left, top }),
  above: { transform: "translate(-50%, calc(-100% - 14px))" },
  right: { transform: "translateY(-50%)" },
  left: { transform: "translate(-100%, -50%)" },
  cardHead: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, fontSize: 12, color: "#5E5D63" },
  cardBig: { margin: 0, fontSize: 24, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.05, color: "#0B0B0F", fontVariantNumeric: "tabular-nums" },
  unit: { marginLeft: 4, fontSize: 13, color: "#5E5D63", letterSpacing: 0 },
  cardRow: { display: "flex", alignItems: "center", gap: 8, margin: 0, fontSize: 13, color: "#5E5D63" },
  cardVal: { marginLeft: "auto", color: "#0B0B0F", fontVariantNumeric: "tabular-nums" },
  sw: { width: 8, height: 8, borderRadius: 2, flexShrink: 0 },
  swFill: (c: string) => ({ backgroundColor: c }),
  tag: { display: "inline-flex", alignItems: "center", height: 20, paddingInline: 8, borderRadius: 999, backgroundColor: "#90FF00", color: "#0B0B0F", fontSize: 11, fontWeight: 500 },
  legend: { display: "flex", flexWrap: "wrap", gap: 16, margin: 0, padding: 0, listStyle: "none", fontSize: 13, color: "#5E5D63" },
  legendItem: { display: "inline-flex", alignItems: "center", gap: 8 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
