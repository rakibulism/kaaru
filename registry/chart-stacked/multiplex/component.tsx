"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const PAD = { top: 10, right: 2, bottom: 30, left: 52 }
const PHONE = "@media (max-width: 860px)"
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
 * Square hairline bars: the first part hatched with an ink outline, the next a solid ink cap, a third in gray.
 * The picked bar (the latest by default) fills yellow. Hover, tap, drag or arrow keys pick a bucket.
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
  const uid = useId().replace(/:/g, "")
  const tableId = `${uid}-table`
  const hatch = `${uid}-hatch`
  const fmt = (v: number) => `${int.format(Math.round(v))}${unit ?? ""}`
  const axis = (v: number) => `${compact.format(v)}${unit ?? ""}`
  const n = labels.length
  const H = W < 520 ? 230 : 300
  const sums = labels.map((_, i) => series.reduce((a, s) => a + (s.values[i] ?? 0), 0))
  const max = niceMax(Math.max(...sums) * 1.05)
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / n
  const bw = Math.max(4, Math.min(22, slot * 0.62))
  const cx = (i: number) => PAD.left + slot * (i + 0.5)
  const y = (v: number) => PAD.top + ih - (v / max) * ih
  const ticks = [0, 0.5, 1].map((f) => f * max)
  const every = Math.ceil(n / Math.max(3, Math.floor(W / 96)))
  const picked = hover ?? n - 1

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
        <span {...stylex.props(styles.when)}>{hover === null ? `Latest · ${labels[picked]}` : labels[picked]}</span>
        {series.map((s, si) => (
          <span key={s.id} {...stylex.props(styles.val)}>
            <span aria-hidden {...stylex.props(styles.sw, si === 0 ? styles.swA : si === 1 ? styles.swB : styles.swC)} />
            {s.label} <strong {...stylex.props(styles.strong)}>{fmt(s.values[picked] ?? 0)}</strong>
          </span>
        ))}
        <span {...stylex.props(styles.tip, styles.pointerTip)}>Hover or use arrow keys</span>
        <span {...stylex.props(styles.tip, styles.touchTip)}>Tap or drag the bars</span>
      </div>

      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={title}
        aria-describedby={tableId}
        tabIndex={0}
        onPointerDown={(e) => pick(e.clientX)}
        onPointerMove={(e) => (e.pointerType === "mouse" || e.buttons) && pick(e.clientX)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setHover((v) => Math.min(n - 1, (v ?? n - 1) + 1))
          if (e.key === "ArrowLeft") setHover((v) => Math.max(0, (v ?? n) - 1))
          if (e.key === "Escape") setHover(null)
        }}
        {...stylex.props(styles.svg)}
        style={{ height: H }}
      >
        <defs>
          <pattern id={hatch} width="3" height="3" patternUnits="userSpaceOnUse">
            <line x1="1.5" y1="0" x2="1.5" y2="3" stroke="#0A0A0A" strokeWidth={0.9} />
          </pattern>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} {...stylex.props(styles.grid)} />
            <text x={PAD.left - 12} y={y(t) + 4} textAnchor="end" {...stylex.props(styles.axis)}>
              {axis(t)}
            </text>
          </g>
        ))}
        {labels.map((label, i) => {
          const on = i === picked
          const dim = hover !== null && !on
          const x = cx(i) - bw / 2
          let acc = 0
          return (
            <g key={label} {...stylex.props(styles.bar, dim && styles.dim)}>
              {series.map((s, si) => {
                const v = s.values[i] ?? 0
                const bottom = y(acc)
                acc += v
                const top = y(acc)
                if (si === 0) {
                  return (
                    <rect
                      key={s.id}
                      x={x + 0.5}
                      y={top + 0.5}
                      width={bw - 1}
                      height={Math.max(1, bottom - top - 1)}
                      rx={1.5}
                      fill={on ? "#F1F42B" : `url(#${hatch})`}
                      stroke="#0A0A0A"
                      strokeWidth={1}
                    />
                  )
                }
                if (bottom - top <= 0.5) return null
                return <rect key={s.id} x={x} y={top} width={bw} height={Math.max(1.5, bottom - top)} rx={1.5} fill={si === 1 ? "#0A0A0A" : "#8E8E87"} />
              })}
            </g>
          )
        })}
        {labels.map((label, i) =>
          (i % every === 0 && n - 1 - i >= every * 0.75) || i === n - 1 ? (
            <text key={label} x={cx(i)} y={H - 8} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} {...stylex.props(styles.axis, i === picked && styles.axisOn)}>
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
    gap: { default: 20, [PHONE]: 16 },
    width: "100%",
    minWidth: 0,
    padding: { default: 24, [PHONE]: 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  text: { display: "grid", gap: 3, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: { default: 18, [PHONE]: 17 }, fontWeight: 400, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#62625C" },
  total: { fontSize: 20, fontWeight: 300, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  readout: {
    boxSizing: "border-box",
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: 18,
    rowGap: 6,
    minHeight: 48,
    paddingBlock: 10,
    paddingInline: 16,
    borderRadius: 14,
    backgroundColor: "#F4F4F1",
    fontSize: 13,
  },
  when: { fontSize: 14, fontWeight: 500 },
  val: { display: "inline-flex", alignItems: "center", gap: 6, color: "#62625C" },
  strong: { color: "#0A0A0A", fontWeight: 500, fontSize: 15, fontVariantNumeric: "tabular-nums" },
  tip: { color: "#62625C", marginLeft: "auto" },
  pointerTip: { display: { default: "inline", "@media (hover: none)": "none" } },
  touchTip: { display: { default: "none", "@media (hover: none)": "inline" } },
  svg: { width: "100%", display: "block", overflow: "visible", cursor: "crosshair", touchAction: "pan-y" },
  grid: { stroke: "#DCDCD7", strokeWidth: 1, strokeDasharray: "1 4", strokeLinecap: "round" },
  axis: { fill: "#62625C", fontSize: 11, fontFamily: "inherit" },
  axisOn: { fill: "#0A0A0A", fontWeight: 500 },
  bar: { transitionProperty: "opacity", transitionDuration: "150ms" },
  dim: { opacity: 0.35 },
  sw: { boxSizing: "border-box", display: "inline-block", width: 10, height: 10, borderRadius: 2, borderWidth: 1, borderStyle: "solid", borderColor: "#0A0A0A" },
  swA: { backgroundImage: "repeating-linear-gradient(90deg, #0A0A0A 0 1px, transparent 1px 3px)" },
  swB: { backgroundColor: "#0A0A0A" },
  swC: { backgroundColor: "#8E8E87", borderColor: "#8E8E87" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
