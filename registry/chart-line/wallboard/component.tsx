"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { LineChartProps } from "../_contract"

const PAD = { top: 14, right: 12, bottom: 34, left: 44 }
const STRIPES = 7
const PHONE = "@media (max-width: 860px)"

function niceMax(v: number) {
  if (v <= 0) return 4
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  const step = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => n <= x) ?? 10
  return step * p
}

/**
 * Dark chart card: the first series as a white line with orange peaks where it runs high,
 * the second series as a teal-to-indigo "barcode" band underneath (stripe height follows its value).
 * Pointer, touch drag or arrow keys pick a period; its values show in the readout above.
 */
export function LineChart({ title, subtitle, labels, series, unit = "", insight }: LineChartProps) {
  const [pick, setPick] = useState<number | null>(null)
  const ref = useRef<SVGSVGElement>(null)
  const [W, setW] = useState(760)
  const H = 280
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const uid = useId().replace(/:/g, "")
  const gradId = `band-${uid}`
  const clipId = `peak-${uid}`
  const tableId = `table-${uid}`

  const lineS = series[0]
  const bandS = series[1]
  const a = lineS?.values ?? []
  const b = bandS?.values ?? []
  const n = labels.length
  const fmt = (v: number) => `${Math.round(v).toLocaleString("en-US")}${unit}`

  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / Math.max(1, n)
  const cx = (i: number) => PAD.left + slot * (i + 0.5)
  const maxA = niceMax(Math.max(1, ...a) * 1.12)
  const lineTop = PAD.top + 6
  const lineBottom = PAD.top + ih * (bandS ? 0.68 : 0.96)
  const y = (v: number) => lineBottom - (v / maxA) * (lineBottom - lineTop)
  const avg = a.reduce((s, v) => s + v, 0) / Math.max(1, a.length)
  const avgY = y(avg)
  const top = Math.max(...a)
  const peakY = y(avg + (top - avg) * 0.55)
  const maxB = Math.max(1, ...b)
  const bandMid = PAD.top + ih * 0.845
  const bandH = ih * 0.22

  const path = a.map((v, i) => `${i ? "L" : "M"}${cx(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  const area = `${path} L${cx(a.length - 1).toFixed(1)} ${PAD.top + ih} L${cx(0).toFixed(1)} ${PAD.top + ih} Z`
  const ticks = [0, 0.5, 1].map((f) => f * maxA)
  const every = Math.ceil(n / Math.max(3, Math.floor(W / 96)))

  const choose = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    const i = Math.floor((clientX - r.left - PAD.left) / slot)
    setPick(Math.max(0, Math.min(n - 1, i)))
  }

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span aria-hidden {...stylex.props(styles.square)} />
          {title}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.readout)} aria-live="polite">
        {pick !== null ? <span {...stylex.props(styles.when)}>{labels[pick]}</span> : null}
        {lineS ? (
          <span {...stylex.props(styles.val)}>
            <span aria-hidden {...stylex.props(styles.swLine)} /> {lineS.label}
            {pick !== null ? <strong {...stylex.props(styles.strong)}>{fmt(a[pick])}</strong> : null}
          </span>
        ) : null}
        {bandS ? (
          <span {...stylex.props(styles.val)}>
            <span aria-hidden {...stylex.props(styles.swBand)} /> {bandS.label}
            {pick !== null ? <strong {...stylex.props(styles.strong)}>{fmt(b[pick])}</strong> : null}
          </span>
        ) : null}
        {pick === null && insight ? <span {...stylex.props(styles.tip)}>{insight}</span> : null}
      </div>
      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={title}
        aria-describedby={tableId}
        tabIndex={0}
        onPointerDown={(e) => choose(e.clientX)}
        onPointerMove={(e) => (e.pointerType === "mouse" || e.buttons > 0) && choose(e.clientX)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setPick(null)}
        onBlur={() => setPick(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setPick((v) => Math.min(n - 1, (v ?? -1) + 1))
          if (e.key === "ArrowLeft") setPick((v) => Math.max(0, (v ?? n) - 1))
          if (e.key === "Escape") setPick(null)
        }}
        {...stylex.props(styles.svg)}
      >
        <defs>
          <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1={PAD.left} x2={W - PAD.right} y1="0" y2="0">
            <stop offset="0" stopColor="#4FB8A1" />
            <stop offset="0.45" stopColor="#EDB24A" />
            <stop offset="0.75" stopColor="#F07A44" />
            <stop offset="1" stopColor="#8484F0" />
          </linearGradient>
          <clipPath id={clipId}>
            <rect x={PAD.left} y={0} width={iw} height={Math.max(0, peakY)} />
          </clipPath>
        </defs>
        <rect x={PAD.left} y={PAD.top} width={iw} height={ih} rx={14} fill="none" stroke="rgba(255,255,255,.12)" />
        {ticks.map((t) => (
          <text key={t} x={PAD.left - 10} y={y(t) + 4} textAnchor="end" {...stylex.props(styles.axis)}>
            {fmt(t)}
          </text>
        ))}
        {labels.map((l, i) =>
          i > 0 && i % every === 0 ? (
            <line key={`g${l}`} x1={PAD.left + slot * i} x2={PAD.left + slot * i} y1={PAD.top} y2={PAD.top + ih} stroke="rgba(255,255,255,.12)" />
          ) : null,
        )}
        {bandS ? (
          <g fill={`url(#${gradId})`}>
            {b.map((v, i) => {
              const hh = bandH * (0.3 + 0.7 * (v / maxB))
              const w = slot / STRIPES
              return Array.from({ length: STRIPES }, (_, k) => (
                <rect
                  key={`${i}-${k}`}
                  x={PAD.left + slot * i + k * w + w * 0.18}
                  y={bandMid - hh / 2}
                  width={Math.max(0.8, w * (k % 3 === 0 ? 0.62 : 0.34))}
                  height={hh}
                  opacity={pick !== null && pick !== i ? 0.28 : 0.45 + ((k * 37 + i * 11) % 50) / 100}
                />
              ))
            })}
          </g>
        ) : null}
        <path d={area} clipPath={`url(#${clipId})`} fill="#FF6A00" opacity={0.92} />
        <line x1={PAD.left} x2={W - PAD.right} y1={avgY} y2={avgY} stroke="#6E6E74" strokeDasharray="2 5" />
        <path d={path} fill="none" stroke="#FFFFFF" strokeWidth={1.6} strokeLinejoin="round" strokeLinecap="round" />
        {pick !== null ? (
          <g>
            <line x1={cx(pick)} x2={cx(pick)} y1={PAD.top} y2={PAD.top + ih} stroke="#FFFFFF" strokeOpacity={0.5} />
            <circle cx={cx(pick)} cy={y(a[pick])} r={5} fill="#FF6A00" stroke="#FFFFFF" strokeWidth={2} />
          </g>
        ) : null}
        {labels.map((l, i) =>
          (i % every === 0 && n - 1 - i > every * 0.6) || i === n - 1 ? (
            <g key={l}>
              <line x1={cx(i)} x2={cx(i)} y1={PAD.top + ih + 4} y2={PAD.top + ih + 10} stroke="#6E6E74" />
              <text x={cx(i)} y={H - 6} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} {...stylex.props(styles.axis)}>
                {l}
              </text>
            </g>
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
          {labels.map((l, i) => (
            <tr key={l}>
              <td>{l}</td>
              {series.map((s) => (
                <td key={s.id}>{fmt(s.values[i])}</td>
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
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#1B1A1D",
    borderRadius: 22,
    color: "#FFFFFF",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, display: "flex", alignItems: "center", gap: 10, fontSize: 16, fontWeight: 400, letterSpacing: "-0.01em" },
  square: { width: 16, height: 16, flexShrink: 0, borderRadius: 5, backgroundColor: "#FF6A00" },
  lede: { margin: 0, fontSize: 13, color: "#A3A3A8", paddingLeft: 26 },
  readout: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: 16,
    rowGap: 6,
    minHeight: 44,
    paddingBlock: 8,
    paddingInline: 16,
    borderRadius: 22,
    backgroundColor: "#2A292D",
    fontSize: 13,
  },
  when: { fontSize: 14, fontWeight: 500 },
  val: { display: "inline-flex", alignItems: "center", gap: 7, color: "#A3A3A8" },
  strong: { color: "#FFFFFF", fontWeight: 500, fontSize: 15, marginLeft: 2, fontVariantNumeric: "tabular-nums" },
  tip: { color: "#A3A3A8", marginLeft: "auto" },
  swLine: { display: "inline-block", width: 14, height: 2, borderRadius: 2, backgroundColor: "#FFFFFF" },
  swBand: { display: "inline-block", width: 14, height: 8, borderRadius: 2, backgroundImage: "linear-gradient(90deg, #4FB8A1, #EDB24A, #8484F0)" },
  svg: { width: "100%", height: 280, display: "block", overflow: "visible", cursor: "crosshair", touchAction: "pan-y", borderRadius: 14, outlineColor: "#FF6A00", outlineOffset: 3 },
  axis: { fill: "#A3A3A8", fontSize: 11, fontFamily: "inherit" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
