"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const H = 280
const PAD = { top: 8, right: 4, bottom: 28, left: 48 }
const TONES = ["#327341", "#F04452", "#2F89C8"]

function niceMax(v: number) {
  if (v <= 0) return 1
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => n <= x) ?? 10
  return step * p
}

const compact = (n: number) => new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n)

/**
 * Each period's parts as paired hairline ticks side by side (green, coral, blue), with faint idle ticks
 * between periods and a dotted grid. Hover or arrow keys pick a period; its values show in a gray tile above.
 */
export function StackedChart({ title, subtitle, labels, series, unit = "", total }: StackedChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const ref = useRef<SVGSVGElement>(null)
  const [W, setW] = useState(720)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const tableId = useId()
  const fmt = (v: number) => `${compact(v)}${unit}`
  const n = labels.length
  const k = series.length
  const max = niceMax(Math.max(...series.flatMap((sr) => sr.values)) * 1.05)
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / n
  const bw = slot > 22 ? 3 : 2
  const pairGap = bw + 2
  const idle = slot > 20 ? Math.min(4, Math.floor(slot / 9)) : 0
  const cx = (i: number) => PAD.left + slot * (i + 0.5)
  const y = (v: number) => PAD.top + ih - (v / max) * ih
  const ticks = [0, 0.5, 1].map((f) => f * max)
  const every = Math.ceil(n / Math.max(3, Math.floor(W / 110)))

  const pick = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    const i = Math.floor((clientX - r.left - PAD.left) / slot)
    setHover(Math.max(0, Math.min(n - 1, i)))
  }

  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.headText)}>
          <h2 {...stylex.props(s.title)}>{title}</h2>
          <p {...stylex.props(s.lede)}>{subtitle}</p>
        </div>
        {total ? <p {...stylex.props(s.total)}>{total}</p> : null}
      </header>
      <div {...stylex.props(s.readout)} aria-live="polite">
        {hover !== null ? <span {...stylex.props(s.when)}>{labels[hover]}</span> : null}
        {series.map((sr, j) => (
          <span key={sr.id} {...stylex.props(s.val)}>
            <span aria-hidden {...stylex.props(s.sw, s.tone(TONES[j % TONES.length]))} />
            {sr.label}
            {hover !== null ? <strong {...stylex.props(s.strong)}>{fmt(sr.values[hover] ?? 0)}</strong> : null}
          </span>
        ))}
        {hover === null ? <span {...stylex.props(s.tip)}>Hover or use arrow keys for a period&apos;s values</span> : null}
      </div>
      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${title}, ${subtitle}`}
        aria-describedby={tableId}
        tabIndex={0}
        onPointerMove={(e) => pick(e.clientX)}
        onPointerLeave={() => setHover(null)}
        onBlur={() => setHover(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setHover((v) => Math.min(n - 1, (v ?? -1) + 1))
          if (e.key === "ArrowLeft") setHover((v) => Math.max(0, (v ?? n) - 1))
        }}
        {...stylex.props(s.svg)}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="#DCE3E3" strokeWidth={1} strokeDasharray="1 5" />
            <text x={PAD.left - 10} y={y(t) + 4} textAnchor="end" {...stylex.props(s.axis)}>
              {fmt(t)}
            </text>
          </g>
        ))}
        {labels.map((label, i) => {
          const dim = hover !== null && hover !== i
          const base = y(0)
          const x0 = cx(i) - ((k - 1) * pairGap) / 2
          return (
            <g key={label} {...stylex.props(s.bar, dim && s.dim)}>
              {Array.from({ length: idle }, (_, q) => {
                const ix = cx(i) - slot / 2 + ((q + 1) * (slot / 2 - 4)) / (idle + 1) - 0.5
                return <rect key={q} x={ix} y={PAD.top + ih * 0.42} width={1} height={ih * 0.58} fill="#D5DDDD" />
              })}
              {series.map((sr, j) => {
                const v = sr.values[i] ?? 0
                if (v <= 0) return null
                return <rect key={sr.id} x={x0 + j * pairGap - bw / 2} y={y(v)} width={bw} height={Math.max(2, base - y(v))} rx={bw / 2} fill={TONES[j % TONES.length]} />
              })}
            </g>
          )
        })}
        {labels.map((label, i) =>
          i % every === 0 || i === n - 1 ? (
            <text key={label} x={cx(i)} y={H - 6} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} {...stylex.props(s.axis)}>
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
                <td key={sr.id}>{fmt(sr.values[i] ?? 0)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

const s = stylex.create({
  card: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: 14,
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
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap", marginBottom: 4 },
  headText: { display: "grid", gap: 4, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#556265" },
  total: { margin: 0, fontSize: 15, fontWeight: 500, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  readout: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: 18,
    rowGap: 4,
    minHeight: 48,
    paddingBlock: 10,
    paddingInline: 18,
    borderRadius: 16,
    backgroundColor: "#EEF2F2",
    fontSize: 13,
  },
  when: { fontSize: 15, fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  val: { display: "inline-flex", alignItems: "center", gap: 6, color: "#556265" },
  strong: { color: "#0E1515", fontWeight: 500, fontSize: 15, fontVariantNumeric: "tabular-nums" },
  tip: { color: "#556265", marginLeft: "auto" },
  sw: { display: "inline-block", width: 8, height: 8, borderRadius: 999 },
  tone: (c: string) => ({ backgroundColor: c }),
  svg: { width: "100%", height: H, display: "block", overflow: "visible", borderRadius: 4, cursor: "crosshair", outlineColor: "#006889" },
  axis: { fill: "#556265", fontSize: 11, fontFamily: "inherit" },
  bar: { transitionProperty: "opacity", transitionDuration: "150ms" },
  dim: { opacity: 0.3 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
