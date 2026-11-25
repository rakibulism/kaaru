"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const H = 330
const PAD = { top: 104, right: 46, bottom: 30, left: 8 }

function niceMax(v: number) {
  if (v <= 0) return 4
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => n <= x) ?? 10
  return step * p
}

/**
 * Stems: each period is a thin ink stem as tall as the first series, topped by a round sky-blue
 * head whose area is the second series. A floating card names the busiest period and follows the
 * pointer, the arrow keys or a finger. The same values sit in a visually hidden table.
 */
export function StackedChart({ title, subtitle, labels, series, unit, total }: StackedChartProps) {
  const titleId = useId()
  const tableId = useId()
  const ref = useRef<SVGSVGElement>(null)
  const [W, setW] = useState(720)
  const [hover, setHover] = useState<number | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const [sa, sb] = series
  const two = !!sb
  const data = labels.map((label, i) => ({ label, a: sa?.values[i] ?? 0, b: sb?.values[i] ?? 0 }))
  const fmt = (v: number) => `${Math.round(v).toLocaleString("en-US")}${unit ?? ""}`
  const n = data.length
  const max = niceMax(Math.max(1, ...data.map((d) => d.a)) * 1.08)
  const maxB = Math.max(1, ...data.map((d) => d.b))
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / Math.max(1, n)
  const stem = Math.max(2, Math.min(4, slot * 0.18))
  const headMax = Math.max(4, Math.min(9, slot * 0.42))
  const cx = (i: number) => PAD.left + slot * (i + 0.5)
  const y = (v: number) => PAD.top + ih - (v / max) * ih
  const r = (b: number) => (b <= 0 ? 0 : 2.5 + Math.sqrt(b / maxB) * (headMax - 2.5))
  const ticks = [0, 0.5, 1].map((f) => f * max)
  const every = Math.ceil(n / Math.max(3, Math.floor(W / 96)))
  const busiest = data.reduce((best, d, i) => (d.a + d.b > data[best].a + data[best].b ? i : best), 0)
  const at = hover ?? busiest
  const p = data[at]

  const pick = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect || !n) return
    const scale = rect.width / W
    const i = Math.floor((clientX - rect.left - PAD.left * scale) / (slot * scale))
    setHover(Math.max(0, Math.min(n - 1, i)))
  }

  /* The card floats over its stem, flipping to whichever side has room. */
  const cardW = 188
  const flip = cx(at) + cardW + 18 > W
  const cardLeft = flip ? Math.max(0, cx(at) - cardW - 14) : cx(at) + 14

  if (!p) return null

  return (
    <section aria-labelledby={titleId} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 id={titleId} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {total ? <p {...stylex.props(styles.total)}>{total}</p> : null}
      </header>
      <div {...stylex.props(styles.wrap)}>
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
              <line key={`c${i}`} x1={cx(i)} x2={cx(i)} y1={PAD.top - 8} y2={y(0)} {...stylex.props(styles.comb)} />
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
              const dim = hover !== null && hover !== i
              const top = y(d.a)
              return (
                <g key={`m${i}`} {...stylex.props(styles.mark, dim && styles.dim)}>
                  <rect x={cx(i) - stem / 2} y={top} width={stem} height={Math.max(stem, y(0) - top)} rx={stem / 2} {...stylex.props(two ? styles.stem : styles.stemAccent)} />
                  {two && d.b > 0 ? <circle cx={cx(i)} cy={top} r={r(d.b)} {...stylex.props(styles.headMark)} /> : null}
                  {!two ? <circle cx={cx(i)} cy={top} r={stem * 0.9 + 0.6} {...stylex.props(styles.headSolo)} /> : null}
                </g>
              )
            })}
            {data.map((d, i) =>
              i % every === 0 || i === n - 1 ? (
                <text key={`l${i}`} x={cx(i)} y={H - 8} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} {...stylex.props(styles.axis, i === at && styles.axisOn)}>
                  {d.label}
                </text>
              ) : null,
            )}
          </svg>
          <div aria-hidden {...stylex.props(styles.tip, styles.tipAt((cardLeft / W) * 100, cardW))}>
            <span {...stylex.props(styles.tipHead)}>
              <span {...stylex.props(styles.when)}>{p.label}</span>
              {hover === null ? <span {...stylex.props(styles.badge)}>Busiest</span> : null}
            </span>
            <span {...stylex.props(styles.big)}>{fmt(p.a + p.b)}</span>
            <span {...stylex.props(styles.row)}>
              <span {...stylex.props(styles.keyStem, !two && styles.keyStemAccent)} />
              {sa?.label} <span {...stylex.props(styles.rowVal)}>{fmt(p.a)}</span>
            </span>
            {two ? (
              <span {...stylex.props(styles.row)}>
                <span {...stylex.props(styles.keyHead)} />
                {sb.label} <span {...stylex.props(styles.rowVal)}>{fmt(p.b)}</span>
              </span>
            ) : null}
          </div>
        </div>
        <p aria-live="polite" {...stylex.props(styles.sr)}>
          {hover !== null ? `${p.label}: ${sa?.label} ${fmt(p.a)}${two ? `, ${sb.label} ${fmt(p.b)}` : ""}` : ""}
        </p>
        <div aria-hidden {...stylex.props(styles.legend)}>
          <span {...stylex.props(styles.key)}>
            <span {...stylex.props(styles.keyStem, !two && styles.keyStemAccent)} />
            {sa?.label}
          </span>
          {two ? (
            <span {...stylex.props(styles.key)}>
              <span {...stylex.props(styles.keyHead)} />
              {sb.label} <span>· dot size</span>
            </span>
          ) : null}
        </div>
        <table id={tableId} {...stylex.props(styles.sr)}>
          <caption>{title}</caption>
          <thead>
            <tr>
              <th>Period</th>
              {series.slice(0, 2).map((s) => (
                <th key={s.id}>{s.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((d, i) => (
              <tr key={i}>
                <td>{d.label}</td>
                <td>{fmt(d.a)}</td>
                {two ? <td>{fmt(d.b)}</td> : null}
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
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 26, [PHONE]: 24 },
    color: "#15142A",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  headText: { display: "grid", gap: 3, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 18, fontWeight: 450, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#5D5C70" },
  total: { margin: 0, fontSize: 26, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  wrap: { position: "relative", display: "grid", gap: 6 },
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
  stem: { fill: "#15142A" },
  stemAccent: { fill: "#2F7CF6" },
  headMark: { fill: "#2F7CF6", stroke: "#FFFFFF", strokeWidth: 2 },
  headSolo: { fill: "#2F7CF6" },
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
  tipHead: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 },
  when: { fontSize: 12, color: "#5D5C70" },
  badge: { height: 18, paddingInline: 7, borderRadius: 999, backgroundColor: "#17162B", color: "#FFFFFF", fontSize: 10, fontWeight: 500, lineHeight: "18px" },
  big: { fontSize: 26, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" },
  row: { display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "#5D5C70" },
  rowVal: { marginLeft: "auto", color: "#15142A", fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  legend: { display: "flex", flexWrap: "wrap", gap: 14, fontSize: 12, color: "#5D5C70" },
  key: { display: "inline-flex", alignItems: "center", gap: 7 },
  keyStem: { width: 3, height: 13, borderRadius: 999, backgroundColor: "#15142A" },
  keyStemAccent: { backgroundColor: "#2F7CF6" },
  keyHead: { width: 9, height: 9, borderRadius: 999, backgroundColor: "#2F7CF6" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
