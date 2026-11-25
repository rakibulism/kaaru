"use client"

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const COLORS = ["#151515", "#8F6BD6", "#DB4A2F"]
const H = 220
const PAD_L = 40
const PAD_B = 28

const int = new Intl.NumberFormat("en-US")
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })

function niceMax(v: number) {
  const p = 10 ** Math.floor(Math.log10(v))
  const m = v / p
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p
}

/**
 * Stacked lollipops: each series is a stem with a dot on top, piled per bucket.
 * Scrub or arrow-key across to light one bucket in lime and read it in a black callout.
 * Legend chips switch series on and off.
 */
export function StackedChart({ title, subtitle, labels, series, unit = "", total }: StackedChartProps) {
  const [hidden, setHidden] = useState<string[]>([])
  const [index, setIndex] = useState<number | null>(null)
  const plot = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(720)
  useEffect(() => {
    const el = plot.current
    if (!el) return
    const ro = new ResizeObserver(() => setWidth(Math.max(280, el.clientWidth)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const n = labels.length
  const visible = (id: string) => !hidden.includes(id)
  const totals = labels.map((_, i) => series.reduce((a, s) => a + (visible(s.id) ? s.values[i] ?? 0 : 0), 0))
  const max = niceMax(Math.max(1, ...totals))
  const slot = (width - PAD_L) / Math.max(1, n)
  const y = (v: number) => H - PAD_B - (v / max) * (H - PAD_B - 16)
  const every = Math.ceil(n / 8)
  /** Stems thicken when there are few buckets and stay hairline for many. */
  const stem = Math.max(2, Math.min(6, slot * 0.035))
  const fmt = (v: number) => `${int.format(Math.round(v))}${unit}`

  const pick = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const s = (rect.width - PAD_L) / n
    setIndex(Math.max(0, Math.min(n - 1, Math.floor((event.clientX - rect.left - PAD_L) / s))))
  }
  const keys = (event: KeyboardEvent<SVGSVGElement>) => {
    if (event.key === "ArrowRight") setIndex((v) => Math.min(n - 1, (v ?? -1) + 1))
    if (event.key === "ArrowLeft") setIndex((v) => Math.max(0, (v ?? n) - 1))
  }
  const toggle = (id: string) =>
    setHidden((h) => (h.includes(id) ? h.filter((x) => x !== id) : h.length < series.length - 1 ? [...h, id] : h))

  const [first, ...rest] = title.split(" ")
  const at = index !== null ? ((PAD_L + slot * index + slot / 2) / width) * 100 : 0

  return (
    <section {...stylex.props(styles.panel)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 {...stylex.props(styles.title)}>
            <span>{first}</span>
            {rest.length ? <span {...stylex.props(styles.rest)}> {rest.join(" ")}</span> : null}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {total ? <span {...stylex.props(styles.total)}>{total}</span> : null}
      </header>

      <div role="group" aria-label="Series" {...stylex.props(styles.legend)}>
        {series.map((s, i) => {
          const on = visible(s.id)
          const sum = s.values.reduce((a, v) => a + v, 0)
          return (
            <button key={s.id} type="button" aria-pressed={on} onClick={() => toggle(s.id)} {...stylex.props(styles.chip, !on && styles.chipOff)}>
              <span aria-hidden="true" style={{ backgroundColor: COLORS[i % COLORS.length] }} {...stylex.props(styles.swatch)} />
              {s.label}
              <span {...stylex.props(styles.chipNum)}>{fmt(sum)}</span>
            </button>
          )
        })}
      </div>

      <div ref={plot} {...stylex.props(styles.plot)}>
        <svg
          viewBox={`0 0 ${width} ${H}`}
          role="img"
          tabIndex={0}
          aria-label={`${title}. ${subtitle}. Use the arrow keys to read each bucket.`}
          onPointerDown={pick}
          onPointerMove={(e) => (e.pointerType === "mouse" || e.buttons ? pick(e) : undefined)}
          onPointerLeave={(e) => (e.pointerType === "mouse" ? setIndex(null) : undefined)}
          onKeyDown={keys}
          onBlur={() => setIndex(null)}
          {...stylex.props(styles.svg)}
        >
          {[0, 0.5, 1].map((f) => (
            <g key={f}>
              <line x1={PAD_L} x2={width} y1={y(max * f)} y2={y(max * f)} stroke="#E8E9EB" strokeDasharray={f === 0 ? undefined : "2 4"} />
              <text x={0} y={y(max * f) + 4} fontSize="11" fill="#7D8086" {...stylex.props(styles.axis)}>
                {compact.format(max * f)}
              </text>
            </g>
          ))}
          {labels.map((label, i) => {
            const cx = PAD_L + slot * i + slot / 2
            let base = 0
            const dim = index !== null && index !== i
            return (
              <g key={label + i} opacity={dim ? 0.3 : 1}>
                {index === i ? <rect x={cx - slot / 2 + 2} y={8} width={slot - 4} height={H - PAD_B - 8} rx="10" fill="rgba(237,242,92,.35)" /> : null}
                {series.map((s, si) => {
                  const v = s.values[i] ?? 0
                  if (!visible(s.id) || v === 0) return null
                  const y0 = y(base)
                  base += v
                  const y1 = y(base)
                  const color = COLORS[si % COLORS.length]
                  return (
                    <g key={s.id}>
                      <line x1={cx} x2={cx} y1={y0 - (si === 0 ? 0 : 3)} y2={y1 + 3} stroke={color} strokeWidth={si === 0 ? stem : stem + 1.5} strokeLinecap="round" />
                      <circle cx={cx} cy={y1} r={stem + (si === 0 ? 1.5 : 2)} fill={color} />
                    </g>
                  )
                })}
                {i % every === 0 ? (
                  <text x={cx} y={H - 8} fontSize="11" textAnchor="middle" fill="#7D8086" {...stylex.props(styles.axis)}>
                    {label}
                  </text>
                ) : null}
              </g>
            )
          })}
        </svg>
        {index !== null ? (
          <div aria-live="polite" style={{ left: `clamp(0px, calc(${at}% - 75px), calc(100% - 160px))` }} {...stylex.props(styles.callout)}>
            <strong {...stylex.props(styles.calloutTitle)}>{labels[index]}</strong>
            {series.map((s, i) =>
              visible(s.id) ? (
                <span key={s.id} {...stylex.props(styles.calloutRow)}>
                  <span aria-hidden="true" style={{ backgroundColor: i === 0 ? "#FFFFFF" : COLORS[i % COLORS.length] }} {...stylex.props(styles.swatch)} />
                  {s.label} <b>{fmt(s.values[index] ?? 0)}</b>
                </span>
              ) : null,
            )}
          </div>
        ) : null}
      </div>
    </section>
  )
}

const styles = stylex.create({
  panel: {
    position: "relative",
    minWidth: 0,
    boxSizing: "border-box",
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 28, [PHONE]: 22 },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E1E2E4",
    padding: { default: 22, [PHONE]: 18 },
    color: "#151515",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 16 },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: { default: 22, [PHONE]: 20 }, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.15 },
  rest: { color: "#9A9DA2" },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5F6267" },
  total: {
    flexShrink: 0,
    paddingBlock: 6,
    paddingInline: 12,
    borderRadius: 999,
    backgroundColor: "#EDF25C",
    color: "#151515",
    fontSize: 12,
    fontWeight: 700,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  },
  legend: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 },
  chip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    minHeight: 40,
    paddingInline: 14,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    backgroundColor: { default: "#F3F3F4", ":hover": "#E8E9EA" },
    color: "#151515",
    font: "inherit",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
  },
  chipOff: { backgroundColor: { default: "transparent", ":hover": "#F3F3F4" }, borderColor: "#E1E2E4", color: "#5F6267", textDecoration: "line-through" },
  chipNum: { color: "#5F6267", fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  swatch: { width: 8, height: 8, borderRadius: 999, flexShrink: 0 },
  plot: { position: "relative" },
  svg: {
    display: "block",
    width: "100%",
    height: H,
    touchAction: "pan-y",
    cursor: "crosshair",
    borderRadius: 12,
    overflow: "visible",
    outlineColor: "#151515",
    outlineOffset: 4,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
  },
  axis: { fontFamily: "inherit", fontVariantNumeric: "tabular-nums" },
  callout: {
    position: "absolute",
    top: -6,
    display: "grid",
    gap: 4,
    minWidth: 150,
    boxSizing: "border-box",
    paddingBlock: 10,
    paddingInline: 14,
    borderRadius: 16,
    backgroundColor: "#151515",
    color: "#FFFFFF",
    fontSize: 12,
    pointerEvents: "none",
  },
  calloutTitle: { fontSize: 13, color: "#EDF25C", fontWeight: 700 },
  calloutRow: { display: "flex", alignItems: "center", gap: 6, fontVariantNumeric: "tabular-nums" },
})
