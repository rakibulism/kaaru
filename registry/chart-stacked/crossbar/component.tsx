"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const PHONE = "@media (max-width: 720px)"
const H = 300
const PAD = { top: 8, right: 4, bottom: 28, left: 48 }
/** Orange first, then gray, then ink: the bottom part is the one the story is about. */
const FILLS = ["#FF5401", "#9A9A9A", "#161616"]

function niceMax(v: number) {
  if (v <= 0) return 1
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => n <= x) ?? 10
  return step * p
}

/**
 * Stacked capsule bars on a white panel, hand-drawn in SVG at the real pixel width.
 * Hover or arrow keys pick a bucket; its values show in the gray tile above.
 */
export function StackedChart({ title, subtitle, labels, series, unit, total }: StackedChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const ref = useRef<SVGSVGElement>(null)
  const [W, setW] = useState(720)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const tableId = useId()
  const fmt = (v: number) => `${Math.round(v).toLocaleString("en-US")}${unit ?? ""}`
  const n = labels.length
  const sums = labels.map((_, i) => series.reduce((acc, s) => acc + (s.values[i] ?? 0), 0))
  const max = niceMax(Math.max(...sums, 0) * 1.05)
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / Math.max(1, n)
  const bw = Math.max(4, Math.min(14, slot * 0.46))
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
        <div {...stylex.props(styles.titles)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {total ? <p {...stylex.props(styles.total)}>{total}</p> : null}
      </header>

      <div {...stylex.props(styles.readout)} aria-live="polite">
        {hover !== null ? <span {...stylex.props(styles.when)}>{labels[hover]}</span> : null}
        {series.map((s, si) => (
          <span key={s.id} {...stylex.props(styles.val)}>
            <span aria-hidden {...stylex.props(styles.sw, styles.fill(FILLS[si % FILLS.length]))} /> {s.label}
            {hover !== null ? <strong {...stylex.props(styles.strong)}>{fmt(s.values[hover] ?? 0)}</strong> : null}
          </span>
        ))}
        {hover === null ? <span {...stylex.props(styles.tip)}>Hover or use arrow keys for a day&apos;s values</span> : null}
      </div>

      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${title}: ${series.map((s) => s.label).join(" and ")}`}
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
            <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="#EDEDED" strokeWidth={1} strokeDasharray="2 4" />
            <text x={PAD.left - 10} y={y(t) + 4} textAnchor="end" {...stylex.props(styles.axis)}>
              {fmt(t)}
            </text>
          </g>
        ))}
        {labels.map((label, i) => {
          let acc = 0
          const parts = series.map((s, si) => {
            const v = s.values[i] ?? 0
            const lo = acc
            acc += v
            return { si, v, y0: y(lo), y1: y(acc) }
          })
          return (
            <g key={label} {...stylex.props(styles.bar, hover !== null && hover !== i && styles.dim)}>
              {parts.map((p, k) => {
                if (p.v <= 0) return null
                const gap = k > 0 ? 2 : 0
                const h = Math.max(k === 0 ? bw : 0, p.y0 - p.y1 - gap)
                if (h <= 1) return null
                return <rect key={p.si} x={cx(i) - bw / 2} y={k === 0 ? p.y0 - h : p.y1} width={bw} height={h} rx={bw / 2} fill={FILLS[p.si % FILLS.length]} />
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
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    padding: 24,
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 32, [PHONE]: 24 },
    color: "#161616",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  titles: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 18, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#545454" },
  total: { margin: 0, fontSize: 24, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" },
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
    borderRadius: 16,
    backgroundColor: "#F6F6F6",
    fontSize: 13,
  },
  when: { fontSize: 15, fontWeight: 500 },
  val: { display: "inline-flex", alignItems: "center", gap: 6, color: "#545454" },
  strong: { color: "#161616", fontWeight: 500, fontSize: 15, fontVariantNumeric: "tabular-nums" },
  tip: { color: "#545454", marginLeft: "auto" },
  svg: { width: "100%", height: H, display: "block", overflow: "visible", cursor: "crosshair", outlineColor: "#161616", outlineOffset: 4, borderRadius: 4 },
  axis: { fill: "#545454", fontSize: 11, fontFamily: "inherit" },
  bar: { transitionProperty: "opacity", transitionDuration: "150ms" },
  dim: { opacity: 0.3 },
  sw: { display: "inline-block", width: 8, height: 8, borderRadius: 999 },
  fill: (c: string) => ({ backgroundColor: c }),
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
