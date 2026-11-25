"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { LineChartProps } from "../_contract"

const H = 300
const PAD = { top: 12, right: 44, bottom: 26, left: 0 }
const TOP = 16
const CARD = { w: 200, h: 124 }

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

/** Above the point when there's room, otherwise beside it, so the card never runs into the header. */
function placeCard(x: number, y: number, width: number): { left: number; top: number; side: "above" | "right" | "left" } {
  if (y >= CARD.h + 14) return { left: Math.max(CARD.w / 2, Math.min(width - CARD.w / 2, x)), top: y, side: "above" }
  const top = Math.max(CARD.h / 2, y + CARD.h / 2 - 8)
  return x + 16 + CARD.w <= width ? { left: x + 16, top, side: "right" } : { left: x - 16, top, side: "left" }
}

/** First series a solid ink line, the comparison a dashed ink line, a third in lavender. */
const STROKES = [
  { color: "#0B0B0F", width: 1.75, dash: undefined, opacity: 1 },
  { color: "#0B0B0F", width: 1.25, dash: "4 4", opacity: 0.45 },
  { color: "#C9A2F2", width: 1.75, dash: undefined, opacity: 1 },
]

/**
 * Ink lines on a hairline grid with the axis on the right. The latest point of the first series is a lime
 * dot; hovering or arrowing through shows a floating card above the point with every series' value.
 */
export function LineChart({ title, subtitle, labels, series, unit = "", insight }: LineChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const [ref, W] = useWidth()
  const tableId = useId()
  const n = labels.length
  const now = n - 1
  const focus = hover ?? now
  const all = series.flatMap((sr) => sr.values)
  const min = Math.min(...all)
  const max = Math.max(...all)
  const floor = Math.max(0, Math.floor(min * 0.8))
  const top = max * 1.12
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const x = (i: number) => PAD.left + 4 + (n === 1 ? iw / 2 : (i / (n - 1)) * (iw - 8))
  const y = (v: number) => PAD.top + ih - ((Math.max(floor, Math.min(top, v)) - floor) / (top - floor || 1)) * ih
  const every = Math.max(1, Math.ceil(n / Math.max(3, Math.floor(W / 96))))
  const fmt = (v: number) => `${compact.format(v)}${unit}`
  const ticks = [floor + (top - floor) / 2, floor + (top - floor) * 0.95]
  const path = (values: number[]) => values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")

  const pick = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    setHover(Math.max(0, Math.min(n - 1, Math.round(((clientX - r.left - PAD.left - 4) / (iw - 8)) * (n - 1)))))
  }

  const lead = series[0]?.values ?? []
  const card = placeCard(x(focus), TOP + y(lead[focus] ?? 0) - 4, W)

  return (
    <section {...stylex.props(s.panel)}>
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.headText)}>
          <h2 {...stylex.props(s.title)}>{title}</h2>
          <p {...stylex.props(s.lede)}>{subtitle}</p>
        </div>
        {insight ? <p {...stylex.props(s.insight)}>{insight}</p> : null}
      </header>
      <div {...stylex.props(s.wrap)}>
        {hover !== null && (
          <div aria-live="polite" {...stylex.props(s.card, s.at(card.left, card.top), s[card.side])}>
            <div {...stylex.props(s.cardHead)}>
              <span>{labels[focus]}</span>
              {focus === now && <span {...stylex.props(s.tag)}>Now</span>}
            </div>
            <p {...stylex.props(s.cardBig)}>
              {int.format(lead[focus] ?? 0)}
              {unit ? <span {...stylex.props(s.unit)}>{unit}</span> : null}
            </p>
            {series.map((sr, k) => (
              <p key={sr.id} {...stylex.props(s.cardRow)}>
                <span aria-hidden {...stylex.props(s.sw, s.swFill(STROKES[k % STROKES.length].color), k === 1 && s.swQuiet)} />
                {sr.label}
                <span {...stylex.props(s.cardVal)}>{int.format(sr.values[focus] ?? 0)}</span>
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
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={W - PAD.right + 8} y1={y(t)} y2={y(t)} {...stylex.props(s.grid)} />
              <text x={W} y={y(t) + 4} textAnchor="end" {...stylex.props(s.axis)}>
                {fmt(t)}
              </text>
            </g>
          ))}
          <line x1={PAD.left} x2={W - PAD.right + 8} y1={y(floor)} y2={y(floor)} {...stylex.props(s.grid)} />
          <text x={W} y={y(floor) + 4} textAnchor="end" {...stylex.props(s.axis)}>
            {fmt(floor)}
          </text>
          {hover !== null && <line x1={x(focus)} x2={x(focus)} y1={0} y2={y(lead[focus] ?? 0) - 8} {...stylex.props(s.cursor)} />}
          {series
            .map((sr, k) => ({ sr, k }))
            .reverse()
            .map(({ sr, k }) => {
              const st = STROKES[k % STROKES.length]
              return (
                <path
                  key={sr.id}
                  d={path(sr.values)}
                  fill="none"
                  stroke={st.color}
                  strokeWidth={st.width}
                  strokeDasharray={st.dash}
                  strokeOpacity={st.opacity}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              )
            })}
          {hover !== null && hover !== now
            ? series.map((sr, k) => (
                <circle key={sr.id} cx={x(hover)} cy={y(sr.values[hover] ?? 0)} r={k === 0 ? 4 : 3} {...stylex.props(s.dot, k > 0 && s.dotQuiet)} />
              ))
            : null}
          {lead.length ? <circle cx={x(now)} cy={y(lead[now])} r={4.5} {...stylex.props(s.nowDot)} /> : null}
          {labels.map((label, i) =>
            i % every === 0 ? (
              <text key={label} x={x(i)} y={H - 6} textAnchor={i === 0 ? "start" : "middle"} {...stylex.props(s.axis)}>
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
            <span aria-hidden {...stylex.props(s.sw, s.swFill(STROKES[k % STROKES.length].color), k === 1 && s.swQuiet)} />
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
  insight: {
    display: "inline-flex",
    alignItems: "center",
    height: 26,
    paddingInline: 10,
    margin: 0,
    borderRadius: 999,
    backgroundColor: "#90FF00",
    color: "#0B0B0F",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  },
  wrap: { position: "relative", paddingTop: TOP, minWidth: 0 },
  svg: { width: "100%", height: H, display: "block", overflow: "visible", cursor: "crosshair", outlineColor: "#7000FF", outlineOffset: 4 },
  grid: { stroke: "rgba(11,11,15,.1)", strokeWidth: 1 },
  axis: { fill: "#5E5D63", fontSize: 11, fontFamily: "inherit", fontVariantNumeric: "tabular-nums" },
  cursor: { stroke: "#0B0B0F", strokeWidth: 1, strokeDasharray: "3 3" },
  nowDot: { fill: "#90FF00", stroke: "#0B0B0F", strokeWidth: 1.5 },
  dot: { fill: "#FBFBFD", stroke: "#0B0B0F", strokeWidth: 1.5 },
  dotQuiet: { strokeOpacity: 0.45 },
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
  swQuiet: { opacity: 0.45 },
  tag: { display: "inline-flex", alignItems: "center", height: 20, paddingInline: 8, borderRadius: 999, backgroundColor: "#90FF00", color: "#0B0B0F", fontSize: 11, fontWeight: 500 },
  legend: { display: "flex", flexWrap: "wrap", gap: 16, margin: 0, padding: 0, listStyle: "none", fontSize: 13, color: "#5E5D63" },
  legendItem: { display: "inline-flex", alignItems: "center", gap: 8 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
