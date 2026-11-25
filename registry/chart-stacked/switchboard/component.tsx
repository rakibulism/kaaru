"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const H = 260
const CELLS = 22
const PAD = { top: 12, right: 8, bottom: 26, left: 44 }
const COLORS = ["#4FBF8F", "#7CC4CC", "#8A9A95"]

function niceMax(v: number) {
  if (v <= 0) return 1
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p
}

const fmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1, notation: "compact" })
const full = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })

export function StackedChart({ title, subtitle, labels, series, unit = "", total }: StackedChartProps) {
  const titleId = useId()
  const tableId = useId()
  const ref = useRef<SVGSVGElement>(null)
  const [W, setW] = useState(720)
  const [hover, setHover] = useState<number | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const parts = series.slice(0, 3)
  const n = labels.length
  const sums = labels.map((_, i) => parts.reduce((a, s) => a + (s.values[i] ?? 0), 0))
  const max = niceMax(Math.max(...sums, 0) * 1.08)
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / Math.max(1, n)
  const bw = Math.max(3, Math.min(30, slot * 0.6))
  const x = (i: number) => PAD.left + slot * i + (slot - bw) / 2
  const y = (v: number) => PAD.top + ih - (v / max) * ih
  const cellH = ih / CELLS
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * max)
  const every = Math.ceil(n / Math.max(3, Math.floor(W / 72)))
  const peak = Math.max(...sums)

  return (
    <section aria-labelledby={titleId} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 id={titleId} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        {total ? <span {...stylex.props(styles.total)}>{total}</span> : null}
      </header>

      <div {...stylex.props(styles.readout)} aria-live="polite">
        {hover !== null ? <strong {...stylex.props(styles.strong)}>{labels[hover]}</strong> : null}
        {parts.map((s, k) => (
          <span key={s.id} {...stylex.props(styles.key)}>
            <i {...stylex.props(styles.sw, styles.swColor(COLORS[k]))} />
            {s.label}
            {hover !== null ? ` ${full.format(s.values[hover] ?? 0)}${unit}` : ""}
          </span>
        ))}
      </div>

      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        height={H}
        role="img"
        aria-label={`${title}. ${subtitle}`}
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
              {fmt.format(t)}
              {unit}
            </text>
          </g>
        ))}
        {labels.map((label, i) => {
          // LED meter: each column is a stack of cells; lit cells show the value, the rest stay faint.
          const lit: number[] = []
          let acc = 0
          let prevCells = 0
          parts.forEach((s, k) => {
            acc += s.values[i] ?? 0
            const upTo = Math.round((acc / max) * CELLS)
            const count = Math.max((s.values[i] ?? 0) > 0 ? 1 : 0, upTo - prevCells)
            for (let c = 0; c < count; c++) lit.push(k)
            prevCells += count
          })
          return (
            <g key={label} opacity={hover === null || hover === i ? 1 : 0.4}>
              {Array.from({ length: CELLS }, (_, c) => (
                <rect
                  key={c}
                  x={x(i)}
                  y={PAD.top + ih - (c + 1) * cellH + 1}
                  width={bw}
                  height={Math.max(1, cellH - 2)}
                  rx={Math.min(2, (cellH - 2) / 2)}
                  fill={c < lit.length ? COLORS[lit[c]] : "rgba(255,255,255,0.04)"}
                />
              ))}
              {sums[i] === peak ? (
                <text x={x(i) + bw / 2} y={PAD.top + ih - Math.min(CELLS, lit.length) * cellH - 6} textAnchor="middle" {...stylex.props(styles.peak)}>
                  {fmt.format(sums[i])}
                  {unit}
                </text>
              ) : null}
              {i % every === 0 ? (
                <text x={x(i) + bw / 2} y={H - 8} textAnchor="middle" {...stylex.props(styles.tick)}>
                  {label}
                </text>
              ) : null}
            </g>
          )
        })}
      </svg>

      <table id={tableId} {...stylex.props(styles.sr)}>
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Period</th>
            {parts.map((s) => (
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
              {parts.map((s) => (
                <td key={s.id}>{full.format(s.values[i] ?? 0)}</td>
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
    display: "flex",
    flexDirection: "column",
    gap: 14,
    minWidth: 0,
    padding: 20,
    backgroundColor: "#1B2224",
    backgroundImage: "linear-gradient(165deg, rgba(255,255,255,0.035), rgba(255,255,255,0) 55%)",
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.06)",
    color: "#F2F4F3",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  headText: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 16, fontWeight: 400, letterSpacing: "-0.005em" },
  subtitle: { margin: 0, fontSize: 13, color: "#99A8A3" },
  total: {
    display: "inline-flex",
    alignItems: "center",
    height: 28,
    paddingInline: 12,
    borderRadius: 999,
    backgroundColor: "#252D2F",
    fontSize: 13,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  readout: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, minHeight: 20, fontSize: 13, color: "#99A8A3", fontVariantNumeric: "tabular-nums" },
  strong: { color: "#F2F4F3", fontWeight: 400 },
  key: { display: "inline-flex", alignItems: "center", gap: 4 },
  sw: { display: "inline-block", width: 10, height: 10, borderRadius: 2 },
  swColor: (c: string) => ({ backgroundColor: c }),
  svg: { display: "block", overflow: "visible", touchAction: "pan-y", outline: { default: "none", ":focus-visible": "2px solid #3DDC68" } },
  grid: { stroke: "rgba(255,255,255,0.08)", strokeWidth: 1, strokeDasharray: "2 4" },
  tick: { fill: "#99A8A3", fontSize: 11, fontFamily: "inherit" },
  peak: { fill: "#F2F4F3", fontSize: 11, fontFamily: "inherit" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
