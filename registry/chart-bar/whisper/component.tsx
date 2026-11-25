"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const H = 280
const PAD = { top: 84, right: 46, bottom: 30, left: 8 }

function niceMax(v: number) {
  if (v <= 0) return 4
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => n <= x) ?? 10
  return step * p
}

/**
 * Single-series stems: each category is a thin ink stem with a round head, and the highlighted one
 * is sky blue. A frosted card reads the highlighted (or hovered) category and follows the pointer,
 * the arrow keys or a finger.
 */
export function BarChart({ title, subtitle, data, unit, highlight }: BarChartProps) {
  const titleId = useId()
  const tableId = useId()
  const ref = useRef<SVGSVGElement>(null)
  const [W, setW] = useState(640)
  const [hover, setHover] = useState<number | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const fmt = (v: number) => `${Math.round(v).toLocaleString("en-US")}${unit ?? ""}`
  const n = data.length
  const max = niceMax(Math.max(1, ...data.map((d) => d.value)) * 1.08)
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / Math.max(1, n)
  const stem = Math.max(2, Math.min(4, slot * 0.18))
  const head = Math.max(3.5, Math.min(6, slot * 0.2))
  const cx = (i: number) => PAD.left + slot * (i + 0.5)
  const y = (v: number) => PAD.top + ih - (v / max) * ih
  const ticks = [0, 0.5, 1].map((f) => f * max)
  const hi = data.findIndex((d) => d.label === highlight)
  const top = data.reduce((best, d, i) => (d.value > data[best].value ? i : best), 0)
  const at = hover ?? (hi >= 0 ? hi : top)
  const p = data[at]

  const pick = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect || !n) return
    const i = Math.floor((clientX - rect.left - PAD.left) / slot)
    setHover(Math.max(0, Math.min(n - 1, i)))
  }

  const cardW = 150
  const flip = cx(at) + cardW + 18 > W
  const cardLeft = flip ? Math.max(0, cx(at) - cardW - 14) : cx(at) + 14

  if (!p) return null

  return (
    <section aria-labelledby={titleId} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 id={titleId} {...stylex.props(styles.title)}>
          {title}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.plot)}>
        <svg
          ref={ref}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={title}
          aria-describedby={tableId}
          tabIndex={0}
          onPointerDown={(e) => pick(e.clientX)}
          onPointerMove={(e) => pick(e.clientX)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
          onBlur={() => setHover(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") setHover((v) => Math.min(n - 1, (v ?? -1) + 1))
            if (e.key === "ArrowLeft") setHover((v) => Math.max(0, (v ?? n) - 1))
            if (e.key === "Escape") setHover(null)
          }}
          {...stylex.props(styles.svg)}
        >
          {data.map((d, i) => (
            <line key={`c${d.label}`} x1={cx(i)} x2={cx(i)} y1={PAD.top - 8} y2={y(0)} {...stylex.props(styles.comb)} />
          ))}
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={W - PAD.right + 6} y1={y(t)} y2={y(t)} {...stylex.props(t === 0 ? styles.base : styles.grid)} />
              <text x={W - PAD.right + 12} y={y(t) + 4} {...stylex.props(styles.axis)}>
                {fmt(t)}
              </text>
            </g>
          ))}
          <line x1={cx(at)} x2={cx(at)} y1={14} y2={y(0)} {...stylex.props(styles.guide)} />
          {data.map((d, i) => {
            const accent = i === hi
            const dim = hover !== null && hover !== i
            const t = y(d.value)
            return (
              <g key={d.label} {...stylex.props(styles.mark, dim && styles.dim)}>
                <rect x={cx(i) - stem / 2} y={t} width={stem} height={Math.max(stem, y(0) - t)} rx={stem / 2} {...stylex.props(accent ? styles.accent : styles.ink)} />
                <circle cx={cx(i)} cy={t} r={head} {...stylex.props(accent ? styles.accent : styles.ink)} />
              </g>
            )
          })}
          {data.map((d, i) => (
            <text key={`l${d.label}`} x={cx(i)} y={H - 8} textAnchor="middle" {...stylex.props(styles.axis, i === at && styles.axisOn)}>
              {d.label}
            </text>
          ))}
        </svg>
        <div aria-hidden {...stylex.props(styles.tip, styles.tipAt((cardLeft / W) * 100, cardW))}>
          <span {...stylex.props(styles.when)}>{p.label}</span>
          <span {...stylex.props(styles.big)}>{fmt(p.value)}</span>
        </div>
      </div>
      <p aria-live="polite" {...stylex.props(styles.sr)}>
        {hover !== null ? `${p.label}: ${fmt(p.value)}` : ""}
      </p>
      <table id={tableId} {...stylex.props(styles.sr)}>
        <caption>{title}</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}>
              <th scope="row">{d.label}</th>
              <td>{fmt(d.value)}</td>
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
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 26, [PHONE]: 24 },
    color: "#15142A",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3 },
  title: { margin: 0, fontSize: 18, fontWeight: 450, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#5D5C70" },
  plot: { position: "relative" },
  svg: { width: "100%", height: H, display: "block", overflow: "visible", cursor: "crosshair", touchAction: "pan-y", outline: { default: null, ":focus-visible": "2px solid #1E63E0" }, borderRadius: 8 },
  comb: { stroke: "#15142A", strokeOpacity: 0.05, strokeWidth: 1 },
  grid: { stroke: "#E2E2E9", strokeWidth: 1, strokeDasharray: "2 5" },
  base: { stroke: "#E2E2E9", strokeWidth: 1 },
  guide: { stroke: "#15142A", strokeOpacity: 0.35, strokeWidth: 1, strokeDasharray: "3 3" },
  axis: { fill: "#5D5C70", fontSize: 11, fontFamily: "inherit" },
  axisOn: { fill: "#15142A", fontWeight: 500 },
  mark: { transitionProperty: "opacity", transitionDuration: "150ms" },
  dim: { opacity: 0.28 },
  ink: { fill: "#15142A" },
  accent: { fill: "#2F7CF6" },
  tip: {
    position: "absolute",
    top: 0,
    display: "grid",
    gap: 4,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(21,20,42,.08)",
    backgroundColor: "rgba(255,255,255,.88)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    boxSizing: "border-box",
    pointerEvents: "none",
    transitionProperty: "left",
    transitionDuration: "160ms",
    transitionTimingFunction: "ease-out",
  },
  tipAt: (pct: number, w: number) => ({ left: `max(0px, min(${pct.toFixed(2)}%, calc(100% - ${w}px)))`, width: w }),
  when: { fontSize: 12, color: "#5D5C70" },
  big: { fontSize: 26, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
