"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const PAD = { top: 44, right: 4, bottom: 28, left: 40 }
const H = 300
const num = new Intl.NumberFormat("en-US")

function niceMax(v: number) {
  if (v <= 0) return 4
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => n <= x) ?? 10
  return step * p
}

/** Stacked pill bars. Hover, tap, drag or arrow keys pick a bucket; a black value chip floats above it. */
export function StackedChart({ title, subtitle, labels, series, unit, total }: StackedChartProps) {
  const ref = useRef<SVGSVGElement>(null)
  const [W, setW] = useState(720)
  const [hi, setHi] = useState<number | null>(null)
  const tableId = useId()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const format = (v: number) => `${num.format(Math.round(v))}${unit ?? ""}`
  const n = labels.length
  const sums = labels.map((_, i) => series.reduce((a, s) => a + (s.values[i] ?? 0), 0))
  const max = niceMax(Math.max(...sums) * 1.05)
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / n
  const bw = Math.max(6, Math.min(22, slot * 0.56))
  const cx = (i: number) => PAD.left + slot * (i + 0.5)
  const y = (v: number) => PAD.top + ih - (v / max) * ih
  const ticks = [0, 0.5, 1].map((f) => f * max)
  const every = Math.ceil(n / Math.max(3, Math.floor(W / 96)))
  const avg = sums.reduce((a, b) => a + b, 0) / Math.max(1, n)
  const peak = sums.indexOf(Math.max(...sums))
  const chipX = hi !== null ? Math.max(PAD.left + 70, Math.min(W - 74, cx(hi))) : 0

  const pick = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const scale = W / r.width
    const s = (iw / n) / scale
    setHi(Math.max(0, Math.min(n - 1, Math.floor((e.clientX - r.left - PAD.left / scale) / s))))
  }
  const keys = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") setHi((v) => Math.min(n - 1, (v ?? -1) + 1))
    else if (e.key === "ArrowLeft") setHi((v) => Math.max(0, (v ?? n) - 1))
    else return
    e.preventDefault()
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
      <div {...stylex.props(styles.wrap)}>
        <div {...stylex.props(styles.legend)}>
          {series.map((s, k) => (
            <span key={s.id} {...stylex.props(styles.key)}>
              <span aria-hidden {...stylex.props(styles.sw, SWATCH[k] ?? SWATCH[2])} /> {s.label}
            </span>
          ))}
          <span {...stylex.props(styles.tip)}>Hover or use arrow keys for values</span>
        </div>
        <div {...stylex.props(styles.plot)}>
          <svg
            ref={ref}
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`${title}, ${subtitle}`}
            aria-describedby={tableId}
            tabIndex={0}
            onPointerDown={pick}
            onPointerMove={(e) => (e.pointerType === "mouse" || e.buttons) && pick(e)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setHi(null)}
            onBlur={() => setHi(null)}
            onKeyDown={keys}
            {...stylex.props(styles.svg)}
          >
            {ticks.map((t) => (
              <g key={t}>
                <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} {...stylex.props(styles.grid)} />
                <text x={0} y={y(t) + 4} {...stylex.props(styles.axis)}>
                  {format(t)}
                </text>
              </g>
            ))}
            <line x1={PAD.left} x2={W - PAD.right} y1={y(avg)} y2={y(avg)} {...stylex.props(styles.avg)} />
            <text x={W - PAD.right - 4} y={y(avg) - 8} textAnchor="end" {...stylex.props(styles.avgText)}>
              avg {format(avg)}
            </text>
            {hi === null ? (
              <text x={cx(peak)} y={y(sums[peak]) - 12} textAnchor="middle" {...stylex.props(styles.peakText)}>
                Peak {format(sums[peak])}
              </text>
            ) : null}
            {hi !== null ? <rect x={cx(hi) - slot / 2 + 2} y={PAD.top - 6} width={slot - 4} height={ih + 6} rx={Math.min(14, slot / 2)} {...stylex.props(styles.focus)} /> : null}
            {labels.map((label, i) => {
              let acc = 0
              return (
                <g key={label} {...stylex.props(styles.bar, hi !== null && hi !== i && styles.dim)}>
                  {series.map((s, k) => {
                    const v = s.values[i] ?? 0
                    const lo = y(acc)
                    acc += v
                    const top = y(acc)
                    const gap = k > 0 ? 3 : 0
                    const h = Math.max(k === 0 ? 4 : 0, lo - top - gap)
                    if (h <= 1 && k > 0) return null
                    return <rect key={s.id} x={cx(i) - bw / 2} y={lo - gap - h} width={bw} height={h} rx={Math.min(bw / 2, Math.max(2, h / 2))} {...stylex.props(FILL[k] ?? FILL[2])} />
                  })}
                </g>
              )
            })}
            {labels.map((label, i) =>
              i % every === 0 || i === n - 1 ? (
                <text key={label} x={cx(i)} y={H - 6} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} {...stylex.props(styles.axis, hi === i && styles.axisOn)}>
                  {label}
                </text>
              ) : null,
            )}
          </svg>
          {hi !== null ? (
            <div aria-live="polite" {...stylex.props(styles.chip, styles.chipAt(chipX))}>
              <span {...stylex.props(styles.chipWhen)}>{labels[hi]}</span>
              {series.map((s) => (
                <span key={s.id}>
                  <strong {...stylex.props(styles.strong)}>{format(s.values[hi] ?? 0)}</strong> {s.label.toLowerCase()}
                </span>
              ))}
            </div>
          ) : null}
        </div>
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
  card: { boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 18, minWidth: 0, padding: { default: 22, "@media (max-width: 480px)": 18 }, backgroundColor: "#FFFFFF", borderRadius: 28, color: "#111111", fontFamily: "inherit" },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 3, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#696969" },
  total: { display: "inline-flex", alignItems: "center", height: 28, paddingInline: 11, borderRadius: 999, backgroundColor: "#F7F8F3", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" },
  wrap: { display: "grid", gap: 6, minWidth: 0 },
  legend: { display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 16, rowGap: 4, fontSize: 13, color: "#696969" },
  key: { display: "inline-flex", alignItems: "center", gap: 7 },
  tip: { marginLeft: "auto", display: { default: "inline", "@media (hover: none)": "none" } },
  plot: { position: "relative", minWidth: 0 },
  svg: { width: "100%", height: H, display: "block", overflow: "visible", cursor: "crosshair", touchAction: "pan-y", borderRadius: 8, outlineOffset: 4 },
  grid: { stroke: "#EFEFEC", strokeWidth: 1 },
  axis: { fill: "#696969", fontSize: 11, fontFamily: "inherit" },
  axisOn: { fill: "#111111", fontWeight: 600 },
  focus: { fill: "#F7F8F3" },
  avg: { stroke: "#111111", strokeWidth: 1, strokeDasharray: "2 5", opacity: 0.5 },
  avgText: { fill: "#696969", fontSize: 11, fontWeight: 600, fontFamily: "inherit" },
  peakText: { fill: "#111111", fontSize: 11, fontWeight: 700, fontFamily: "inherit" },
  bar: { transitionProperty: "opacity", transitionDuration: "150ms" },
  dim: { opacity: 0.35 },
  f0: { fill: "#111111" },
  f1: { fill: "#E9675A" },
  f2: { fill: "#C9C9C4" },
  chip: {
    position: "absolute",
    top: 0,
    display: "flex",
    alignItems: "center",
    gap: 10,
    height: 34,
    paddingInline: 14,
    borderRadius: 999,
    backgroundColor: "#1A1A1C",
    color: "#B5B5B6",
    fontSize: 12,
    whiteSpace: "nowrap",
    pointerEvents: "none",
    transform: "translateX(-50%)",
  },
  chipAt: (x: number) => ({ left: x }),
  chipWhen: { color: "#DCFF44", fontWeight: 600 },
  strong: { color: "#FFFFFF", fontWeight: 600, fontSize: 13 },
  sw: { display: "inline-block", width: 10, height: 10, borderRadius: 999 },
  sw0: { backgroundColor: "#111111" },
  sw1: { backgroundColor: "#E9675A" },
  sw2: { backgroundColor: "#C9C9C4" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})

const FILL = [styles.f0, styles.f1, styles.f2]
const SWATCH = [styles.sw0, styles.sw1, styles.sw2]
