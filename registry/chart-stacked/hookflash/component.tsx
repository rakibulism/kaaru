"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const H = 300
const PAD = { top: 8, right: 4, bottom: 28, left: 48 }
const TONES = ["#1E1214", "#C8312A", "#FFB36B"] as const

function niceMax(v: number) {
  if (v <= 0) return 4
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => n <= x) ?? 10
  return step * p
}

function fmt(n: number, unit?: string) {
  const s = n >= 10000 ? `${(n / 1000).toLocaleString("en-US", { maximumFractionDigits: 1 })}k` : Math.round(n).toLocaleString("en-US")
  return unit ? `${s}${unit}` : s
}

/**
 * A white card with a large thin title and a row of tinted chips to show every part or one alone.
 * Bars are fully rounded capsules stacked bottom-up (burnt ink, ember red, apricot) over dotted grid
 * lines. Hover, drag or arrow keys pick a bar; its values show in a tinted pill above the plot.
 */
export function StackedChart({ title, subtitle, labels, series, unit, total }: StackedChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const [only, setOnly] = useState<string>("all")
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

  const parts = series.slice(0, 3).map((s, i) => ({ ...s, tone: TONES[i] }))
  const shown = only === "all" ? parts : parts.filter((p) => p.id === only)
  const n = labels.length
  const sums = labels.map((_, i) => shown.reduce((a, p) => a + (p.values[i] ?? 0), 0))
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
        <div {...stylex.props(styles.headText)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.subtitle)}>{total ? `${total} · ${subtitle}` : subtitle}</p>
        </div>
        {parts.length > 1 ? (
          <div role="group" aria-label="Show" {...stylex.props(styles.seg)}>
            {[{ id: "all", label: "All" }, ...parts].map((p) => (
              <button key={p.id} type="button" aria-pressed={only === p.id} onClick={() => setOnly(p.id)} {...stylex.props(styles.segItem, only === p.id && styles.segOn)}>
                {p.label}
              </button>
            ))}
          </div>
        ) : null}
      </header>

      <div {...stylex.props(styles.wrap)}>
        <div aria-live="polite" {...stylex.props(styles.readout)}>
          {hover !== null ? (
            <>
              <span {...stylex.props(styles.when)}>{labels[hover]}</span>
              {shown.map((p) => (
                <span key={p.id} {...stylex.props(styles.val)}>
                  <span aria-hidden {...stylex.props(styles.sw, styles.tone(p.tone))} /> {p.label} <strong {...stylex.props(styles.strong)}>{fmt(p.values[hover] ?? 0, unit)}</strong>
                </span>
              ))}
            </>
          ) : (
            <>
              {shown.map((p) => (
                <span key={p.id} {...stylex.props(styles.val)}>
                  <span aria-hidden {...stylex.props(styles.sw, styles.tone(p.tone))} /> {p.label}
                </span>
              ))}
              <span {...stylex.props(styles.tip, styles.pointerTip)}>Hover or use arrow keys for a period&apos;s values</span>
              <span {...stylex.props(styles.tip, styles.touchTip)}>Tap or drag across the bars</span>
            </>
          )}
        </div>
        <svg
          ref={ref}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`${title}, ${subtitle}`}
          aria-describedby={tableId}
          tabIndex={0}
          onPointerDown={(e) => pick(e.clientX)}
          onPointerMove={(e) => pick(e.clientX)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
          onBlur={() => setHover(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") setHover((v) => Math.min(n - 1, (v ?? -1) + 1))
            if (e.key === "ArrowLeft") setHover((v) => Math.max(0, (v ?? n) - 1))
          }}
          {...stylex.props(styles.svg)}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="#1E1214" strokeOpacity={0.22} strokeWidth={1.4} strokeDasharray="0.1 5" strokeLinecap="round" />
              <text x={PAD.left - 10} y={y(t) + 4} textAnchor="end" {...stylex.props(styles.axis)}>
                {fmt(t, unit)}
              </text>
            </g>
          ))}
          {labels.map((label, i) => {
            const dim = hover !== null && hover !== i
            let acc = 0
            return (
              <g key={label} {...stylex.props(styles.bar, dim && styles.dim)}>
                {shown.map((p, k) => {
                  const v = p.values[i] ?? 0
                  const lo = y(acc)
                  acc += v
                  const hi = y(acc)
                  const gap = k > 0 && lo - hi > 3 ? 2 : 0
                  const hgt = lo - hi - gap
                  if (k > 0 && hgt <= 1) return null
                  return <rect key={p.id} x={cx(i) - bw / 2} y={hi} width={bw} height={k === 0 ? Math.max(bw, lo - hi) : hgt} rx={bw / 2} fill={p.tone} />
                })}
              </g>
            )
          })}
          {labels.map((label, i) =>
            i === n - 1 || (i % every === 0 && n - 1 - i >= Math.ceil(every / 2)) ? (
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
              {parts.map((p) => (
                <th key={p.id}>{p.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {labels.map((label, i) => (
              <tr key={label}>
                <td>{label}</td>
                {parts.map((p) => (
                  <td key={p.id}>{fmt(p.values[i] ?? 0, unit)}</td>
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
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    borderRadius: { default: 28, [PHONE]: 24 },
    backgroundColor: "#FFFFFF",
    color: "#1E1214",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  headText: { display: "grid", gap: 3, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: { default: 30, [PHONE]: 26 }, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.1 },
  subtitle: { margin: 0, fontSize: 14, color: "#5E4A4C" },
  seg: { display: "inline-flex", gap: 2, padding: 3, maxWidth: "100%", overflowX: "auto", scrollbarWidth: "none", borderRadius: 999, backgroundColor: "rgba(90,40,30,.07)" },
  segItem: {
    height: { default: 30, [PHONE]: 40 },
    paddingInline: { default: 12, [PHONE]: 14 },
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "rgba(90,40,30,.12)" },
    color: "#5E4A4C",
    font: "inherit",
    fontSize: { default: 13, [PHONE]: 14 },
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "160ms",
    outlineColor: "#1E1214",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  segOn: { backgroundColor: { default: "#FFFFFF", ":hover": "#FFFFFF" }, color: "#1E1214", fontWeight: 600 },
  wrap: { display: "grid", gap: 14, minWidth: 0 },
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
    borderRadius: { default: 999, [PHONE]: 20 },
    backgroundColor: "rgba(90,40,30,.07)",
    fontSize: 13,
  },
  when: { fontSize: 15, fontWeight: 600 },
  val: { display: "inline-flex", alignItems: "center", gap: 6, color: "#5E4A4C" },
  strong: { color: "#1E1214", fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums" },
  sw: { display: "inline-block", width: 8, height: 8, borderRadius: 999 },
  tone: (c: string) => ({ backgroundColor: c }),
  tip: { color: "#5E4A4C", marginLeft: "auto" },
  pointerTip: { display: { default: "inline", "@media (hover: none)": "none" } },
  touchTip: { display: { default: "none", "@media (hover: none)": "inline" } },
  svg: { width: "100%", height: H, display: "block", overflow: "visible", borderRadius: 4, cursor: "crosshair", touchAction: "pan-y", outlineColor: "#1E1214", outlineOffset: 4, outlineWidth: 2, outlineStyle: { default: "none", ":focus-visible": "solid" } },
  axis: { fill: "#5E4A4C", fontSize: 11, fontFamily: "inherit" },
  bar: { transitionProperty: "opacity", transitionDuration: "150ms" },
  dim: { opacity: 0.28 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
