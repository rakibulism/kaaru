"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const H = 300
const PAD = { top: 8, right: 4, bottom: 28, left: 48 }
const FILLS = ["#0B0D0E", "#F04820", "#C9CED6"]

function niceMax(v: number) {
  if (v <= 0) return 4
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => n <= x) ?? 10
  return step * p
}

/** Pill bars stacked in ink, red-orange and gray. Hover or arrow keys pick a bar; its values show in the white readout above. */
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
  const list = series.slice(0, 3)
  const n = labels.length
  const fmt = (v: number) => `${Math.round(v).toLocaleString("en-US")}${unit ? ` ${unit}` : ""}`
  const axis = (v: number) => (v >= 1000 ? `${+(v / 1000).toFixed(1)}k` : String(Math.round(v)))
  const sums = labels.map((_, i) => list.reduce((a, s) => a + (s.values[i] ?? 0), 0))
  const max = niceMax(Math.max(1, ...sums) * 1.05)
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
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>
          {subtitle}
          {total ? <span> · {total}</span> : null}
        </p>
      </header>
      <div {...stylex.props(styles.readout)} aria-live="polite">
        {hover !== null ? <span {...stylex.props(styles.when)}>{labels[hover]}</span> : null}
        {list.map((s, k) => (
          <span key={s.id} {...stylex.props(styles.val)}>
            <span aria-hidden {...stylex.props(styles.sw)} style={{ backgroundColor: FILLS[k] }} /> {s.label}
            {hover !== null ? <strong {...stylex.props(styles.strong)}>{fmt(s.values[hover] ?? 0)}</strong> : null}
          </span>
        ))}
        {hover === null ? <span {...stylex.props(styles.tip)}>Hover or use arrow keys for a period&apos;s values</span> : null}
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
        {...stylex.props(styles.svg)}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="#E3E6EB" strokeWidth={1} strokeDasharray="2 4" />
            <text x={PAD.left - 10} y={y(t) + 4} textAnchor="end" {...stylex.props(styles.axis)}>
              {axis(t)}
            </text>
          </g>
        ))}
        {labels.map((l, i) => {
          let acc = 0
          return (
            <g key={l} {...stylex.props(styles.bar, hover !== null && hover !== i && styles.dim)}>
              {list.map((s, k) => {
                const v = s.values[i] ?? 0
                const base = y(acc)
                acc += v
                const top = y(acc)
                const gap = k > 0 ? 2 : 0
                const h = base - top - gap
                if (v <= 0 || h < 1) return null
                return <rect key={s.id} x={cx(i) - bw / 2} y={top} width={bw} height={k === 0 ? Math.max(bw, h) : h} rx={bw / 2} fill={FILLS[k]} />
              })}
            </g>
          )
        })}
        {labels.map((l, i) =>
          i % every === 0 || i === n - 1 ? (
            <text key={l} x={cx(i)} y={H - 6} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} {...stylex.props(styles.axis)}>
              {l}
            </text>
          ) : null,
        )}
      </svg>
      <table id={tableId} {...stylex.props(styles.sr)}>
        <caption>{title}</caption>
        <thead>
          <tr>
            <th>Period</th>
            {list.map((s) => (
              <th key={s.id}>{s.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {labels.map((l, i) => (
            <tr key={l}>
              <td>{l}</td>
              {list.map((s) => (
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
    display: "flex",
    flexDirection: "column",
    gap: 16,
    minWidth: 0,
    padding: 22,
    backgroundColor: "#F9FAFC",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    borderRadius: 28,
    color: "#0B0D0E",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#5F646C" },
  readout: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: 18,
    rowGap: 4,
    minHeight: 48,
    paddingBlock: 10,
    paddingInline: 18,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    fontSize: 13,
  },
  when: { fontSize: 15, fontWeight: 500 },
  val: { display: "inline-flex", alignItems: "center", gap: 6, color: "#5F646C" },
  strong: { color: "#0B0D0E", fontWeight: 500, fontSize: 15, fontVariantNumeric: "tabular-nums" },
  tip: { color: "#5F646C", marginLeft: "auto" },
  sw: { display: "inline-block", width: 8, height: 8, borderRadius: 999 },
  svg: { width: "100%", height: H, display: "block", overflow: "visible", borderRadius: 4, cursor: "crosshair", outlineOffset: 4 },
  axis: { fill: "#5F646C", fontSize: 11, fontFamily: "inherit" },
  bar: { transitionProperty: "opacity", transitionDuration: "150ms" },
  dim: { opacity: 0.3 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
