"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const H = 300
const PAD = { top: 8, right: 4, bottom: 28, left: 48 }
const TONES = ["#0A0A0A", "#C9C9C9", "#E3E3E3"]

const int = new Intl.NumberFormat("en-US")
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })

function niceMax(v: number) {
  if (v <= 0) return 4
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => n <= x) ?? 10
  return step * p
}

/**
 * Hairline stacked bars in a barcode rhythm. Hover or arrow keys pick a bucket: its bottom part turns
 * mint with an ink edge, the rest dim, and the values show in the gray tile above.
 */
export function StackedChart({ title, subtitle, labels, series, unit, total }: StackedChartProps) {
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
  const fmt = (v: number) => `${int.format(Math.round(v))}${unit ?? ""}`
  const axis = (v: number) => `${compact.format(v)}${unit ?? ""}`
  const n = labels.length
  const sums = labels.map((_, i) => series.reduce((a, s) => a + (s.values[i] ?? 0), 0))
  const max = niceMax(Math.max(...sums) * 1.05)
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / n
  const bw = Math.max(2, Math.min(8, slot * 0.22))
  const cx = (i: number) => PAD.left + slot * (i + 0.5)
  const y = (v: number) => PAD.top + ih - (v / max) * ih
  const ticks = [0, 0.5, 1].map((f) => f * max)
  const every = Math.ceil(n / Math.max(3, Math.floor(W / 110)))

  const pick = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    setHover(Math.max(0, Math.min(n - 1, Math.floor((clientX - r.left - PAD.left) / slot))))
  }

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {total ? <span {...stylex.props(styles.total)}>{total}</span> : null}
      </header>

      <div {...stylex.props(styles.readout)} aria-live="polite">
        {hover !== null ? <span {...stylex.props(styles.when)}>{labels[hover]}</span> : null}
        {series.map((s, si) => (
          <span key={s.id} {...stylex.props(styles.val)}>
            <span aria-hidden {...stylex.props(styles.sw)} style={{ backgroundColor: TONES[si % TONES.length] }} />
            {s.label}
            {hover !== null ? <strong {...stylex.props(styles.strong)}>{fmt(s.values[hover] ?? 0)}</strong> : null}
          </span>
        ))}
        {hover === null ? <span {...stylex.props(styles.tip)}>Hover or use arrow keys for a period&apos;s values</span> : null}
      </div>

      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={title}
        aria-describedby={tableId}
        tabIndex={0}
        onPointerMove={(e) => pick(e.clientX)}
        onPointerLeave={() => setHover(null)}
        onBlur={() => setHover(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setHover((v) => Math.min(n - 1, (v ?? -1) + 1))
          if (e.key === "ArrowLeft") setHover((v) => Math.max(0, (v ?? n) - 1))
        }}
        {...stylex.props(styles.svg)}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} {...stylex.props(styles.grid)} />
            <text x={PAD.left - 10} y={y(t) + 4} textAnchor="end" {...stylex.props(styles.axis)}>
              {axis(t)}
            </text>
          </g>
        ))}
        {labels.map((label, i) => {
          const dim = hover !== null && hover !== i
          const on = hover === i
          let acc = 0
          return (
            <g key={label} {...stylex.props(styles.bar, dim && styles.dim)}>
              {series.map((s, si) => {
                const v = s.values[i] ?? 0
                const bottom = y(acc)
                acc += v
                const top = y(acc)
                const gap = si > 0 && bottom - top > 3 ? 2 : 0
                const h = si === 0 ? Math.max(2, bottom - top) : Math.max(0, bottom - top - gap)
                if (h <= 0) return null
                return (
                  <rect
                    key={s.id}
                    x={cx(i) - bw / 2}
                    y={si === 0 ? bottom - h : top}
                    width={bw}
                    height={h}
                    rx={1}
                    fill={on && si === 0 ? "#76FB91" : TONES[si % TONES.length]}
                    stroke={on && si === 0 ? "#0A0A0A" : undefined}
                    strokeWidth={on && si === 0 ? 1 : undefined}
                  />
                )
              })}
            </g>
          )
        })}
        {labels.map((label, i) =>
          i % every === 0 || i === n - 1 ? (
            <text key={label} x={cx(i)} y={H - 6} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} {...stylex.props(styles.axis)}>
              {label}
            </text>
          ) : null,
        )}
      </svg>

      <table id={tableId} {...stylex.props(styles.sr)}>
        <caption>{title}</caption>
        <thead>
          <tr>
            <th>Period</th>
            {series.map((s) => (
              <th key={s.id}>{s.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {labels.map((label, i) => (
            <tr key={label}>
              <td>{label}</td>
              {series.map((s) => (
                <td key={s.id}>{fmt(s.values[i] ?? 0)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

const styles = stylex.create({
  card: {
    position: "relative",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 16,
    width: "100%",
    minWidth: 0,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 15, fontWeight: 400 },
  lede: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5A5A5A" },
  total: { fontSize: 18, fontWeight: 300, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  readout: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: 18,
    rowGap: 4,
    minHeight: 48,
    boxSizing: "border-box",
    paddingBlock: 10,
    paddingInline: 18,
    borderRadius: 3,
    backgroundColor: "#F1F1F1",
    fontSize: 13,
  },
  when: { fontSize: 15, fontWeight: 500 },
  val: { display: "inline-flex", alignItems: "center", gap: 6, color: "#5A5A5A" },
  strong: { color: "#0A0A0A", fontWeight: 400, fontSize: 18, fontVariantNumeric: "tabular-nums" },
  tip: { color: "#5A5A5A", marginLeft: "auto" },
  sw: { display: "inline-block", width: 8, height: 8, borderRadius: 999, outlineWidth: 1, outlineStyle: "solid", outlineColor: "rgba(10,10,10,.12)" },
  svg: { width: "100%", height: H, display: "block", overflow: "visible", borderRadius: 4, cursor: "crosshair" },
  grid: { stroke: "#B9B9B9", strokeWidth: 1, strokeDasharray: "1 5" },
  axis: { fill: "#5A5A5A", fontSize: 11, fontFamily: "inherit" },
  bar: { transitionProperty: "opacity", transitionDuration: "150ms" },
  dim: { opacity: 0.35 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
