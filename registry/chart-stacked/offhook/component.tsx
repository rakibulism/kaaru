"use client"

import { useEffect, useId, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const H = 300
/** The timeline lane that runs through the middle of the waveform. */
const LANE = 28
const PAD = { top: 26, right: 44, bottom: 26, left: 4 }
const PAD_RIGHT_NARROW = 30
const CARD_W = 184
/** Fills: first series ink above the lane; the rest stack below it, red then warm gray. */
const FILL = ["#141312", "#E1382D", "#CFCCC3"]

function niceMax(v: number) {
  if (v <= 0) return 4
  const p = 10 ** Math.floor(Math.log10(v))
  const n = v / p
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => n <= x) ?? 10
  return step * p
}

/**
 * Bars as a call waveform: each period is a mirrored capsule, the first series rising above a
 * pill timeline lane and the other parts stacked below it, so the split reads as a shape. Dates
 * run through the lane. Hover, drag or arrow keys pick a period: its date becomes an ink chip in
 * the lane and a floating card gives each part and the split. The busiest period carries a red lamp.
 */
export function StackedChart({ title, subtitle, labels, series, unit, total }: StackedChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const ref = useRef<SVGSVGElement>(null)
  const [W, setW] = useState(720)
  const tableId = useId()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const fmt = (v: number) => `${Math.round(v).toLocaleString("en-US")}${unit ?? ""}`
  const top = series[0]
  const below = series.slice(1, 3)
  const n = labels.length
  const a = (i: number) => top?.values[i] ?? 0
  const b = (i: number) => below.reduce((s, x) => s + (x.values[i] ?? 0), 0)
  const idx = labels.map((_, i) => i)

  const maxA = Math.max(1, ...idx.map(a)) * 1.06
  const maxB = Math.max(1, ...idx.map(b)) * 1.06
  const unitPx = (H - PAD.top - PAD.bottom - LANE - 8) / (maxA + maxB)
  const step = niceMax(Math.max(maxA, maxB)) / 2
  const right = W < 480 ? PAD_RIGHT_NARROW : PAD.right
  const iw = W - PAD.left - right
  const slot = iw / Math.max(1, n)
  const bw = Math.max(3, Math.min(10, slot * 0.42))
  const laneTop = PAD.top + 4 + maxA * unitPx
  const laneBot = laneTop + LANE
  const mid = laneTop + LANE / 2
  const cx = (i: number) => PAD.left + slot * (i + 0.5)
  const up = (v: number) => v * unitPx
  const ticksA = [1, 2, 3, 4].map((k) => k * step).filter((v) => v <= maxA)
  const ticksB = [1, 2, 3, 4].map((k) => k * step).filter((v) => v <= maxB)

  // Lane dates: evenly spaced, at least ~76px apart, the last one always shown.
  const every = Math.max(1, Math.ceil(76 / slot))
  const shown = new Set<number>()
  for (let i = 0; i < n; i += every) shown.add(i)
  for (const i of [...shown]) if (i !== n - 1 && (n - 1 - i) * slot < 76) shown.delete(i)
  shown.add(n - 1)

  const pick = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    setHover(Math.max(0, Math.min(n - 1, Math.floor((clientX - r.left - PAD.left) / slot))))
  }

  const sum = (i: number) => a(i) + b(i)
  const peak = idx.reduce((p, i) => (sum(i) > sum(p) ? i : p), 0)
  const share = (i: number) => (sum(i) ? Math.round((a(i) / sum(i)) * 100) : 0)
  const cardLeft = hover === null ? 0 : cx(hover) + (cx(hover) > W / 2 ? -CARD_W - 16 : 16)
  const chipW = hover !== null ? labels[hover].length * 7 + 22 : 0
  const chipX = hover === null ? 0 : Math.max(PAD.left, Math.min(cx(hover) - chipW / 2, W - right - chipW))
  const totalOf = (vals: number[]) => vals.reduce((s, v) => s + v, 0)

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.stage)}>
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
          {ticksA.map((v) => (
            <g key={`a${v}`}>
              <line x1={PAD.left} x2={W - right} y1={laneTop - 4 - up(v)} y2={laneTop - 4 - up(v)} {...stylex.props(styles.grid)} />
              <text x={W - right + 10} y={laneTop - 4 - up(v) + 4} {...stylex.props(styles.axis)}>
                {fmt(v)}
              </text>
            </g>
          ))}
          {ticksB.map((v) => (
            <g key={`b${v}`}>
              <line x1={PAD.left} x2={W - right} y1={laneBot + 4 + up(v)} y2={laneBot + 4 + up(v)} {...stylex.props(styles.grid)} />
              <text x={W - right + 10} y={laneBot + 4 + up(v) + 4} {...stylex.props(styles.axis)}>
                {fmt(v)}
              </text>
            </g>
          ))}

          {/* Direct labels instead of a legend. */}
          {top ? (
            <text x={PAD.left} y={14} {...stylex.props(styles.tag)}>
              ▲ {top.label}
            </text>
          ) : null}
          {below.length ? (
            <text x={PAD.left} y={H - 6} {...stylex.props(styles.tag)}>
              ▼ {below.map((x) => x.label).join(" + ")}
            </text>
          ) : null}

          <rect x={PAD.left} y={laneTop} width={iw} height={LANE} rx={LANE / 2} {...stylex.props(styles.lane)} />
          {hover === null &&
            labels.map((l, i) =>
              shown.has(i) ? (
                <text key={l} x={cx(i)} y={mid + 4} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} {...stylex.props(styles.date)}>
                  {l}
                </text>
              ) : null,
            )}

          {idx.map((i) => {
            const dim = hover !== null && hover !== i
            const ha = Math.max(bw, up(a(i)))
            let y = laneBot + 4
            return (
              <g key={labels[i]} {...stylex.props(styles.bar, dim && styles.dim)}>
                <rect x={cx(i) - bw / 2} y={laneTop - 4 - ha} width={bw} height={ha} rx={bw / 2} fill={FILL[0]} />
                {below.map((sr, k) => {
                  const hb = Math.max(k === 0 ? bw : 0, up(sr.values[i] ?? 0))
                  const el = <rect key={sr.id} x={cx(i) - bw / 2} y={y} width={bw} height={hb} rx={bw / 2} fill={FILL[k + 1]} />
                  y += hb + (hb > 0 ? 2 : 0)
                  return el
                })}
                {i === peak && hover === null ? (
                  <circle cx={cx(i)} cy={laneTop - 4 - ha + bw / 2} r={Math.max(1.6, bw / 2 - 1.6)} {...stylex.props(styles.peak)} />
                ) : null}
              </g>
            )
          })}

          {hover !== null ? (
            <g>
              <rect x={chipX} y={laneTop + 3} width={chipW} height={LANE - 6} rx={(LANE - 6) / 2} {...stylex.props(styles.chip)} />
              <text x={chipX + chipW / 2} y={mid + 4} textAnchor="middle" {...stylex.props(styles.chipText)}>
                {labels[hover]}
              </text>
            </g>
          ) : null}
        </svg>

        {hover !== null ? (
          <div aria-hidden {...stylex.props(styles.tip, styles.tipAt(Math.max(0, Math.min(cardLeft, W - CARD_W))))}>
            {series.slice(0, 3).map((sr, k) => (
              <span key={sr.id} {...stylex.props(styles.tipRow)}>
                <span {...stylex.props(styles.sw, styles.swFill(FILL[k]))} /> {sr.label}
                <strong {...stylex.props(styles.tipNum)}>{fmt(sr.values[hover] ?? 0)}</strong>
              </span>
            ))}
            <span {...stylex.props(styles.split)}>
              <span {...stylex.props(styles.splitA, styles.splitW(share(hover)))} />
            </span>
            <span {...stylex.props(styles.tipFoot)}>
              {share(hover)}% {top?.label.toLowerCase()}
            </span>
          </div>
        ) : null}
      </div>

      <div {...stylex.props(styles.strip)} aria-live="polite">
        {series.slice(0, 3).map((sr) => (
          <span key={sr.id}>
            {sr.label} <strong {...stylex.props(styles.stripNum)}>{fmt(totalOf(sr.values))}</strong>
          </span>
        ))}
        {total ? (
          <span>
            Total <strong {...stylex.props(styles.stripNum)}>{total}</strong>
          </span>
        ) : null}
        {n ? (
          <span>
            <span aria-hidden {...stylex.props(styles.peakDot)} /> Busiest <strong {...stylex.props(styles.stripNum)}>{labels[peak]}</strong>
          </span>
        ) : null}
      </div>

      <table id={tableId} {...stylex.props(styles.sr)}>
        <caption>{title}</caption>
        <thead>
          <tr>
            <th>Period</th>
            {series.map((sr) => (
              <th key={sr.id}>{sr.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {labels.map((l, i) => (
            <tr key={l}>
              <td>{l}</td>
              {series.map((sr) => (
                <td key={sr.id}>{fmt(sr.values[i] ?? 0)}</td>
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
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#F8F7F3",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    borderRadius: { default: 28, [PHONE]: 24 },
    color: "#141312",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3, minWidth: 0 },
  title: { margin: 0, fontSize: 19, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.2 },
  lede: { margin: 0, fontSize: 13, color: "#5F5D57" },
  stage: { position: "relative", height: H, minWidth: 0 },
  svg: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    display: "block",
    overflow: "visible",
    cursor: "crosshair",
    touchAction: "pan-y",
    borderRadius: 4,
    outlineColor: "#141312",
    outlineOffset: 4,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  grid: { stroke: "#E2E0D9", strokeWidth: 1, strokeDasharray: "1 5", strokeLinecap: "round" },
  axis: { fill: "#5F5D57", fontSize: 11, fontFamily: "inherit" },
  tag: { fill: "#141312", fontSize: 12, fontFamily: "inherit", fontWeight: 500 },
  lane: { fill: "#FFFFFF" },
  date: { fill: "#5F5D57", fontSize: 11, fontFamily: "inherit", fontWeight: 500 },
  bar: { transitionProperty: "opacity", transitionDuration: "150ms" },
  dim: { opacity: 0.22 },
  peak: { fill: "#E1382D" },
  chip: { fill: "#141312" },
  chipText: { fill: "#FFFFFF", fontSize: 11, fontFamily: "inherit", fontWeight: 600 },
  tip: {
    position: "absolute",
    top: 0,
    width: CARD_W,
    boxSizing: "border-box",
    display: "grid",
    gap: 8,
    padding: 14,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E2E0D9",
    pointerEvents: "none",
    fontSize: 13,
    color: "#5F5D57",
  },
  tipAt: (left: number) => ({ left }),
  tipRow: { display: "flex", alignItems: "center", gap: 6, minWidth: 0 },
  tipNum: { marginLeft: "auto", color: "#141312", fontWeight: 400, fontSize: 20, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" },
  split: { display: "flex", height: 6, borderRadius: 999, backgroundColor: "#E1382D", overflow: "hidden" },
  splitA: { height: "100%", backgroundColor: "#141312" },
  splitW: (pct: number) => ({ width: `${pct}%` }),
  tipFoot: { fontSize: 12 },
  sw: { display: "inline-block", width: 8, height: 8, flexShrink: 0, borderRadius: 999 },
  swFill: (c: string) => ({ backgroundColor: c }),
  strip: { display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 20, rowGap: 6, fontSize: 13, color: "#5F5D57" },
  stripNum: { color: "#141312", fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  peakDot: {
    display: "inline-block",
    width: 10,
    height: 10,
    boxSizing: "border-box",
    marginRight: 4,
    borderRadius: 999,
    backgroundColor: "#E1382D",
    borderWidth: 2.5,
    borderStyle: "solid",
    borderColor: "#141312",
    verticalAlign: "middle",
  },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
