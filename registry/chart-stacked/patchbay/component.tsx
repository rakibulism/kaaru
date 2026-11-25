"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const H = 300
const PAD = { top: 16, right: 8, bottom: 30, left: 44 }

function niceMax(v: number) {
  if (v <= 0) return 4
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => n <= x) ?? 10
  return step * p
}

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })
const whole = new Intl.NumberFormat("en-US")

/**
 * Lollipops on a deep teal tile: one hairline stem per bucket. A filled dot marks the first part; the stem
 * keeps rising to a hollow ring for the total, so the gap between dot and ring is the rest. Faint
 * overlapping circles sit behind. Hover, arrow keys, tap or drag pick a bucket; a hidden table carries
 * the same numbers.
 */
export function StackedChart({ title, subtitle, labels, series, unit, total }: StackedChartProps) {
  const [pick, setPick] = useState<number | null>(null)
  const ref = useRef<SVGSVGElement>(null)
  const [W, setW] = useState(720)
  const tableId = useId()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const [sa, ...others] = series
  const a = labels.map((_, i) => sa?.values[i] ?? 0)
  const b = labels.map((_, i) => others.reduce((sum, s) => sum + (s.values[i] ?? 0), 0))
  const nameA = sa?.label ?? ""
  const nameB = others.map((s) => s.label).join(" + ")
  const two = others.length > 0
  const fmt = (v: number) => `${compact.format(v)}${unit ?? ""}`

  const n = labels.length
  const max = niceMax(Math.max(...a.map((v, i) => v + b[i])) * 1.05)
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / n
  const cx = (i: number) => PAD.left + slot * (i + 0.5)
  const y = (v: number) => PAD.top + ih - (v / max) * ih
  const ticks = [0, 0.5, 1].map((f) => f * max)
  const every = Math.ceil(n / Math.max(3, Math.floor(W / 96)))
  const r = Math.max(3, Math.min(5, slot * 0.22))
  const rings = Array.from({ length: 9 }, (_, i) => PAD.left + (iw / 8) * i)

  const at = (clientX: number) => {
    const box = ref.current?.getBoundingClientRect()
    if (!box) return
    const i = (((clientX - box.left) / box.width) * W - PAD.left) / slot
    setPick(Math.max(0, Math.min(n - 1, Math.floor(i))))
  }

  const cut = title.indexOf(" ")
  const first = cut < 0 ? title : title.slice(0, cut)
  const rest = cut < 0 ? "" : title.slice(cut + 1)
  const sumA = a.reduce((x, v) => x + v, 0)
  const sumB = b.reduce((x, v) => x + v, 0)

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span>{first}</span>
          {rest ? <span {...stylex.props(styles.muted)}> {rest}</span> : null}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>

      <div {...stylex.props(styles.stats)}>
        <p {...stylex.props(styles.stat)}>
          <span {...stylex.props(styles.big)}>{whole.format(sumA)}</span>
          <span {...stylex.props(styles.per)}>/{nameA.toLowerCase()}</span>
        </p>
        {two ? (
          <p {...stylex.props(styles.stat)}>
            <span aria-hidden {...stylex.props(styles.ringKey)} />
            <span {...stylex.props(styles.big)}>{whole.format(sumB)}</span>
            <span {...stylex.props(styles.per)}>/{nameB.toLowerCase()}</span>
          </p>
        ) : null}
        {total ? <p {...stylex.props(styles.total)}>{total}</p> : null}
      </div>

      <div {...stylex.props(styles.wrap)}>
        <div {...stylex.props(styles.readout)} aria-live="polite">
          {pick !== null ? (
            <>
              <span {...stylex.props(styles.when)}>{labels[pick]}</span>
              <span {...stylex.props(styles.val)}>
                <span aria-hidden {...stylex.props(styles.key, styles.keyA)} /> {nameA} <strong {...stylex.props(styles.strong)}>{fmt(a[pick])}</strong>
              </span>
              {two ? (
                <span {...stylex.props(styles.val)}>
                  <span aria-hidden {...stylex.props(styles.key, styles.keyB)} /> {nameB} <strong {...stylex.props(styles.strong)}>{fmt(b[pick])}</strong>
                </span>
              ) : null}
            </>
          ) : (
            <>
              <span {...stylex.props(styles.val)}>
                <span aria-hidden {...stylex.props(styles.key, styles.keyA)} /> {nameA}
              </span>
              {two ? (
                <span {...stylex.props(styles.val)}>
                  <span aria-hidden {...stylex.props(styles.key, styles.keyB)} /> {nameB}, to the ring
                </span>
              ) : null}
            </>
          )}
        </div>
        <svg
          ref={ref}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={title}
          aria-describedby={tableId}
          tabIndex={0}
          onPointerDown={(e) => at(e.clientX)}
          onPointerMove={(e) => (e.pointerType === "mouse" || e.buttons > 0) && at(e.clientX)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setPick(null)}
          onBlur={() => setPick(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") setPick((v) => Math.min(n - 1, (v ?? -1) + 1))
            if (e.key === "ArrowLeft") setPick((v) => Math.max(0, (v ?? n) - 1))
          }}
          {...stylex.props(styles.svg)}
        >
          <g aria-hidden>
            {rings.map((x) => (
              <circle key={x} cx={x} cy={PAD.top + ih * 0.55} r={ih * 0.62} fill="none" stroke="rgba(255,255,255,.22)" strokeWidth={1} />
            ))}
          </g>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="rgba(255,255,255,.22)" strokeWidth={1} strokeDasharray="2 5" />
              <text x={PAD.left - 10} y={y(t) + 4} textAnchor="end" {...stylex.props(styles.axis)}>
                {fmt(t)}
              </text>
            </g>
          ))}
          {labels.map((label, i) => {
            const on = pick === i
            return (
              <g key={label} {...stylex.props(styles.stem, pick !== null && !on && styles.dim)}>
                <line x1={cx(i)} x2={cx(i)} y1={y(0)} y2={y(a[i] + b[i])} stroke={on ? "#FFFFFF" : "rgba(255,255,255,.6)"} strokeWidth={on ? 1.75 : 1.25} />
                {two && b[i] > 0 ? <circle cx={cx(i)} cy={y(a[i] + b[i])} r={r} fill="none" stroke="#FFFFFF" strokeWidth={1.5} /> : null}
                <circle cx={cx(i)} cy={y(a[i])} r={r + (on ? 1.5 : 0)} fill="#FFFFFF" />
              </g>
            )
          })}
          {labels.map((label, i) =>
            (i % every === 0 && n - 1 - i >= every / 2) || i === n - 1 ? (
              <text key={label} x={cx(i)} y={H - 8} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} {...stylex.props(styles.axis)}>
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
                  <td key={s.id}>{whole.format(s.values[i] ?? 0)}</td>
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
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    boxSizing: "border-box",
    padding: { default: 24, [PHONE]: 20 },
    borderRadius: 22,
    overflow: "hidden",
    color: "#FFFFFF",
    fontFamily: "inherit",
    backgroundColor: "#3F7681",
    backgroundImage: "radial-gradient(120% 90% at 100% 100%, #A6CADC 0%, rgba(127,173,183,.55) 38%, rgba(63,118,129,0) 70%)",
  },
  head: { display: "grid", gap: 6 },
  title: { margin: 0, display: "grid", fontSize: { default: 22, [PHONE]: 21 }, fontWeight: 400, lineHeight: 1.08, letterSpacing: "-0.01em" },
  muted: { color: "#EAF4F6" },
  lede: { margin: 0, fontSize: 13, color: "#EAF4F6", lineHeight: 1.4 },
  stats: { display: "flex", flexWrap: "wrap", alignItems: "baseline", columnGap: { default: 40, [PHONE]: 22 }, rowGap: 6 },
  stat: { margin: 0, display: "flex", alignItems: "baseline", gap: 6 },
  big: { fontSize: { default: 48, [PHONE]: 34 }, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  per: { fontSize: 14, color: "#EAF4F6" },
  ringKey: { alignSelf: "flex-start", width: 9, height: 9, marginTop: 4, boxSizing: "border-box", borderRadius: 999, borderWidth: 1.5, borderStyle: "solid", borderColor: "#FFFFFF" },
  total: { margin: 0, fontSize: 14, color: "#EAF4F6" },
  wrap: { display: "grid", gap: 12, minWidth: 0 },
  readout: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: 18,
    rowGap: 4,
    minHeight: 46,
    boxSizing: "border-box",
    paddingBlock: 10,
    paddingInline: 18,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.14)",
    fontSize: 13,
  },
  when: { fontSize: 15, fontWeight: 500 },
  val: { display: "inline-flex", alignItems: "center", gap: 6, color: "#EAF4F6" },
  strong: { color: "#FFFFFF", fontWeight: 500, fontSize: 15, fontVariantNumeric: "tabular-nums" },
  key: { display: "inline-block", width: 9, height: 9, boxSizing: "border-box", borderRadius: 999 },
  keyA: { backgroundColor: "#FFFFFF" },
  keyB: { borderWidth: 1.5, borderStyle: "solid", borderColor: "#FFFFFF" },
  svg: { width: "100%", height: H, display: "block", overflow: "visible", cursor: "crosshair", touchAction: "pan-y", outlineColor: "#FFFFFF", outlineOffset: 3 },
  axis: { fill: "#EAF4F6", fontSize: 11, fontFamily: "inherit" },
  stem: { transitionProperty: "opacity", transitionDuration: "150ms" },
  dim: { opacity: 0.35 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
