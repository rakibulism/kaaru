"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const H = 300
const PAD = { top: 8, right: 4, bottom: 28, left: 48 }
const TONES = ["#2E7F70", "#BA6519", "rgba(60,70,40,0.28)"]

function niceMax(v: number) {
  if (v <= 0) return 4
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => n <= x) ?? 10
  return step * p
}

/** Thin rounded pill bars stacked from the bottom; hover or arrow keys fill the olive readout tile above. */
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
  const fmt = (v: number) => `${Math.round(v).toLocaleString("en-US")}${unit ? ` ${unit}` : ""}`
  const n = labels.length
  const sums = labels.map((_, i) => series.reduce((a, s) => a + (s.values[i] ?? 0), 0))
  const max = niceMax(Math.max(...sums) * 1.05)
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / n
  const bw = Math.max(4, Math.min(10, slot * 0.34))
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
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {total ? <p {...stylex.props(styles.total)}>{total}</p> : null}
      </header>
      <div {...stylex.props(styles.wrap)}>
        <div {...stylex.props(styles.readout)} aria-live="polite">
          {hover !== null ? <span {...stylex.props(styles.when)}>{labels[hover]}</span> : null}
          {series.map((s, si) => (
            <span key={s.id} {...stylex.props(styles.val)}>
              <span aria-hidden {...stylex.props(styles.sw)} style={{ backgroundColor: TONES[si % TONES.length] }} /> {s.label}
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
              <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="rgba(60,70,40,0.16)" strokeWidth={1} strokeDasharray="2 4" />
              <text x={PAD.left - 10} y={y(t) + 4} textAnchor="end" {...stylex.props(styles.axis)}>
                {Math.round(t).toLocaleString("en-US")}
              </text>
            </g>
          ))}
          {labels.map((label, i) => {
            const dim = hover !== null && hover !== i
            let acc = 0
            return (
              <g key={label} {...stylex.props(styles.bar, dim && styles.dim)}>
                {series.map((s, si) => {
                  const v = s.values[i] ?? 0
                  const lo = y(acc)
                  acc += v
                  const hi = y(acc)
                  const h = lo - hi
                  if (si > 0 && h <= 1) return null
                  const gap = si > 0 && h > 3 ? 2 : 0
                  return (
                    <rect
                      key={s.id}
                      x={cx(i) - bw / 2}
                      y={si === 0 ? Math.min(hi, lo - bw) : hi}
                      width={bw}
                      height={si === 0 ? Math.max(bw, h) : Math.max(0, h - gap)}
                      rx={bw / 2}
                      fill={TONES[si % TONES.length]}
                    />
                  )
                })}
              </g>
            )
          })}
          {labels.map((label, i) =>
            (i % every === 0 && n - 1 - i >= every * 0.6) || i === n - 1 ? (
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
      </div>
    </section>
  )
}

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 20,
    backgroundColor: "#E7EBDE",
    borderRadius: 24,
    color: "#1E2812",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 15, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#545E47" },
  total: { margin: 0, fontSize: 15, fontWeight: 500, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  wrap: { display: "grid", gap: 14, minWidth: 0 },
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
    backgroundColor: "rgba(120,128,100,0.10)",
    fontSize: 13,
  },
  when: { fontSize: 15, fontWeight: 500 },
  val: { display: "inline-flex", alignItems: "center", gap: 6, color: "#545E47" },
  strong: { color: "#1E2812", fontWeight: 500, fontSize: 15, fontVariantNumeric: "tabular-nums" },
  tip: { color: "#545E47", marginLeft: "auto" },
  sw: { display: "inline-block", width: 8, height: 8, borderRadius: 999 },
  svg: { width: "100%", height: H, display: "block", overflow: "visible", borderRadius: 4, cursor: "crosshair", outlineColor: "#1E2812" },
  axis: { fill: "#545E47", fontSize: 11, fontFamily: "inherit" },
  bar: { transitionProperty: "opacity", transitionDuration: "150ms" },
  dim: { opacity: 0.3 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
