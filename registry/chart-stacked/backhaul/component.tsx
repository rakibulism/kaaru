"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const H = 300
const PAD = { top: 44, right: 4, bottom: 28, left: 4 }
const TONES = ["#0C0C0E", "#D6336C", "#ACACB2"]
const int = new Intl.NumberFormat("en-US")

/**
 * The barcode chart: one rounded line per bucket, its height the total, later parts stacked on top as caps.
 * Hover, tap, drag or arrow keys pick a bucket: it thickens inside a soft halo and a dark tooltip shows its values.
 */
export function StackedChart({ title, subtitle, labels, series, unit, total }: StackedChartProps) {
  const [pick, setPick] = useState<number | null>(null)
  const ref = useRef<SVGSVGElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [W, setW] = useState(720)
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const tableId = useId()
  const fmt = (v: number) => `${int.format(Math.round(v))}${unit ?? ""}`
  const n = labels.length
  const sums = labels.map((_, i) => series.reduce((a, s) => a + (s.values[i] ?? 0), 0))
  const max = Math.max(1, ...sums) * 1.04
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / n
  const cx = (i: number) => PAD.left + slot * (i + 0.5)
  const y = (v: number) => PAD.top + ih - (v / max) * ih
  const thin = Math.max(3, Math.min(12, Math.round(slot * 0.32 * 2) / 2))
  const thick = Math.min(slot - 3, thin + 6)
  const halo = thick + 8
  const every = Math.ceil(n / Math.max(3, Math.floor(W / 90)))

  const fromX = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    setPick(Math.max(0, Math.min(n - 1, Math.floor((clientX - r.left - PAD.left) / slot))))
  }
  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    fromX(e.clientX)
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      /* fine without capture */
    }
  }
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === "mouse" || e.buttons) fromX(e.clientX)
  }
  const onKey = (e: KeyboardEvent<SVGSVGElement>) => {
    if (e.key === "ArrowRight") setPick((p) => Math.min(n - 1, (p ?? -1) + 1))
    else if (e.key === "ArrowLeft") setPick((p) => Math.max(0, (p ?? n) - 1))
    else if (e.key === "Home") setPick(0)
    else if (e.key === "End") setPick(n - 1)
    else if (e.key === "Escape") setPick(null)
    else return
    e.preventDefault()
  }
  const tipLeft = pick !== null ? Math.max(100, Math.min(W - 100, cx(pick))) : 0

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {total ? <span {...stylex.props(styles.total)}>{total}</span> : null}
      </header>
      <div {...stylex.props(styles.legend)} aria-hidden>
        {series.map((s, si) => (
          <span key={s.id} {...stylex.props(styles.key)}>
            <span {...stylex.props(styles.sw)} style={{ backgroundColor: TONES[si % TONES.length] }} />
            {s.label}
          </span>
        ))}
        <span {...stylex.props(styles.hint)}>Hover, tap or use arrow keys for a period’s values</span>
      </div>
      <div ref={stageRef} {...stylex.props(styles.stage)}>
        {pick !== null ? (
          <div {...stylex.props(styles.tip)} style={{ left: tipLeft }} aria-live="polite">
            <span {...stylex.props(styles.tipLabel)}>{labels[pick]}</span>
            <span>{series.map((s) => `${fmt(s.values[pick] ?? 0)} ${s.label.toLowerCase()}`).join(" · ")}</span>
          </div>
        ) : null}
        <svg
          ref={ref}
          role="img"
          aria-label={`${title}. Values in the table that follows.`}
          aria-describedby={tableId}
          tabIndex={0}
          width="100%"
          height={H}
          viewBox={`0 0 ${W} ${H}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onKeyDown={onKey}
          {...stylex.props(styles.svg)}
        >
          <line x1={PAD.left} x2={W - PAD.right} y1={y(0) + 0.5} y2={y(0) + 0.5} stroke="#0C0C0E" strokeOpacity={0.14} />
          {labels.map((label, i) => {
            const on = i === pick
            const w = on ? thick : thin
            const top = y(sums[i])
            let acc = 0
            return (
              <g key={label}>
                {on ? <rect x={cx(i) - halo / 2} y={top - 4} width={halo} height={y(0) - top + 4} rx={halo / 2} fill="#F5F5F7" stroke="#E6E6EA" strokeWidth={1} /> : null}
                {series.map((s, si) => {
                  const v = s.values[i] ?? 0
                  const bottom = y(acc)
                  acc += v
                  const segTop = y(acc)
                  if (si > 0 && v <= 0) return null
                  return (
                    <rect
                      key={s.id}
                      x={cx(i) - w / 2}
                      y={segTop}
                      width={w}
                      height={si === 0 ? Math.max(0, bottom - segTop) : Math.max(w, bottom - segTop)}
                      rx={w / 2}
                      fill={TONES[si % TONES.length]}
                      {...stylex.props(styles.seg, si === 0 && pick !== null && !on && styles.dim)}
                    />
                  )
                })}
              </g>
            )
          })}
          {labels.map((label, i) =>
            (i % every === 0 && n - 1 - i >= every / 2) || i === n - 1 ? (
              <text key={`t${label}`} x={cx(i)} y={H - 8} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} {...stylex.props(styles.tick)}>
                {label}
              </text>
            ) : null,
          )}
        </svg>
      </div>
      <table id={tableId} {...stylex.props(styles.sr)}>
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Period</th>
            {series.map((s) => (
              <th key={s.id} scope="col">
                {s.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {labels.map((label, i) => (
            <tr key={label}>
              <th scope="row">{label}</th>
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
    gap: 18,
    width: "100%",
    minWidth: 0,
    padding: { default: 22, "@media (max-width: 860px)": 18 },
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E6E6EA",
    borderRadius: 22,
    color: "#0C0C0E",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  text: { display: "grid", gap: 4, minWidth: 0, flexGrow: 1, flexBasis: 200 },
  title: { margin: 0, fontSize: 17, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.25 },
  lede: { margin: 0, fontSize: 13, color: "#66666C" },
  total: { fontSize: 22, fontWeight: 300, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  legend: { display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", fontSize: 13 },
  key: { display: "inline-flex", alignItems: "center", gap: 8 },
  sw: { width: 3, height: 14, borderRadius: 999 },
  hint: { marginLeft: "auto", fontSize: 12, color: "#66666C", display: { default: "inline", "@media (max-width: 640px)": "none" } },
  stage: { position: "relative", minWidth: 0 },
  svg: { display: "block", overflow: "visible", touchAction: "pan-y", cursor: "crosshair", borderRadius: 12, outlineColor: "#1754EA", outlineOffset: 4 },
  seg: { transitionProperty: "opacity", transitionDuration: "160ms" },
  dim: { opacity: 0.35 },
  tick: { fontSize: 11, fill: "#66666C", fontFamily: "inherit" },
  tip: {
    position: "absolute",
    top: 0,
    transform: "translateX(-50%)",
    display: "grid",
    gap: 1,
    paddingBlock: 6,
    paddingInline: 10,
    borderRadius: 10,
    backgroundColor: "#0C0C0E",
    color: "#FFFFFF",
    fontSize: 12.5,
    fontWeight: 500,
    whiteSpace: "nowrap",
    pointerEvents: "none",
    zIndex: 1,
  },
  tipLabel: { fontSize: 11, opacity: 0.72, fontWeight: 400 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
