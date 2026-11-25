"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const PAD = { top: 12, right: 8, bottom: 26, left: 44 }
const FILL = ["#d7ff00", "#4a4a4a", "#9e9e9e"]

function niceMax(v: number) {
  if (v <= 0) return 1
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p
}

const fmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })

/** Rounded bars on a charcoal card: lime first, grays on top. Hover or arrow keys move a readout. */
export function StackedChart({ title, subtitle, labels, series, unit = "", total }: StackedChartProps) {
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
  const H = W < 480 ? 200 : 260
  const tableId = useId()
  const n = labels.length
  const sums = labels.map((_, i) => series.reduce((a, s) => a + (s.values[i] ?? 0), 0))
  const max = niceMax(Math.max(...sums) * 1.08)
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / n
  const bw = Math.max(4, Math.min(30, slot * 0.56))
  const x = (i: number) => PAD.left + slot * i + (slot - bw) / 2
  const y = (v: number) => PAD.top + ih - (v / max) * ih
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * max)
  const every = Math.ceil(n / Math.max(3, Math.floor(W / 72)))
  const format = (v: number) => `${fmt.format(v)}${unit}`

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {total ? <span {...stylex.props(styles.total)}>{total}</span> : null}
      </header>
      <div {...stylex.props(styles.wrap)}>
        <div {...stylex.props(styles.readout)} aria-live="polite">
          {hover !== null ? <strong {...stylex.props(styles.strong)}>{labels[hover]}</strong> : <span>Hover a bar for values</span>}
          {series.map((s, k) => (
            <span key={s.id}>
              <i {...stylex.props(styles.sw, styles.swColor(FILL[k % FILL.length]))} /> {s.label}
              {hover !== null && ` ${format(s.values[hover] ?? 0)}`}
            </span>
          ))}
        </div>
        <svg
          ref={ref}
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          height={H}
          role="img"
          aria-label={`${title}, ${subtitle}`}
          aria-describedby={tableId}
          tabIndex={0}
          onPointerMove={(e) => {
            const r = ref.current?.getBoundingClientRect()
            if (!r) return
            const i = Math.floor((((e.clientX - r.left) / r.width) * W - PAD.left) / slot)
            setHover(i >= 0 && i < n ? i : null)
          }}
          onPointerLeave={() => setHover(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") setHover((v) => Math.min(n - 1, (v ?? -1) + 1))
            else if (e.key === "ArrowLeft") setHover((v) => Math.max(0, (v ?? n) - 1))
            else return
            e.preventDefault()
          }}
          onBlur={() => setHover(null)}
          {...stylex.props(styles.svg)}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} {...stylex.props(styles.grid)} />
              <text x={PAD.left - 8} y={y(t) + 4} textAnchor="end" {...stylex.props(styles.tick)}>
                {format(t)}
              </text>
            </g>
          ))}
          {labels.map((label, i) => {
            let base = 0
            return (
              <g key={label} opacity={hover === null || hover === i ? 1 : 0.45}>
                {series.map((s, k) => {
                  const v = s.values[i] ?? 0
                  const top = y(base + v)
                  const h = Math.max(0, y(base) - top - (k > 0 ? 2 : 0))
                  base += v
                  return <rect key={s.id} x={x(i)} y={top} width={bw} height={h} rx={Math.min(6, bw / 2)} fill={FILL[k % FILL.length]} />
                })}
                {i % every === 0 && (
                  <text x={x(i) + bw / 2} y={H - 8} textAnchor="middle" {...stylex.props(styles.tick)}>
                    {label}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
        <table id={tableId} {...stylex.props(styles.sr)}>
          <caption>{title}</caption>
          <thead>
            <tr>
              <th scope="col">Period</th>
              {series.map((s) => (
                <th key={s.id} scope="col">
                  {s.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {labels.map((l, i) => (
              <tr key={l}>
                <th scope="row">{l}</th>
                {series.map((s) => (
                  <td key={s.id}>{format(s.values[i] ?? 0)}</td>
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
    gap: 20,
    minWidth: 0,
    padding: 24,
    backgroundColor: "#222222",
    backgroundImage: "radial-gradient(90% 70% at 0% 100%, rgba(215,255,0,0.07), transparent 70%)",
    borderRadius: 28,
    color: "#ffffff",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 14, color: "#9e9e9e" },
  total: { fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" },
  wrap: { display: "grid", gap: 8, minWidth: 0 },
  readout: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, minHeight: 20, fontSize: 13, color: "#9e9e9e", fontVariantNumeric: "tabular-nums" },
  strong: { color: "#ffffff", fontWeight: 600 },
  sw: { display: "inline-block", width: 8, height: 8, marginRight: 6, borderRadius: 999 },
  swColor: (c: string) => ({ backgroundColor: c }),
  svg: { display: "block", overflow: "visible", touchAction: "pan-y", borderRadius: 6, outline: { default: "none", ":focus-visible": "2px solid #d7ff00" } },
  grid: { stroke: "rgba(255,255,255,0.10)", strokeWidth: 1, strokeDasharray: "2 4" },
  tick: { fill: "#9e9e9e", fontSize: 11, fontFamily: "inherit" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
