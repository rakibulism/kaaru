"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const H = 260
const PAD = { top: 44, right: 4, bottom: 28, left: 4 }
const int = new Intl.NumberFormat("en-US")

/**
 * Barcode bars: one rounded line per category, the called-out one solid blue. Hover, tap or arrow keys pick a bar;
 * it thickens to ink inside a soft halo and a dark tooltip shows its value.
 */
export function BarChart({ title, subtitle, data, unit, highlight }: BarChartProps) {
  const [pick, setPick] = useState<number | null>(null)
  const ref = useRef<SVGSVGElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [W, setW] = useState(640)
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(240, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const tableId = useId()
  const fmt = (v: number) => `${int.format(Math.round(v))}${unit ?? ""}`
  const n = data.length
  const max = Math.max(1, ...data.map((d) => d.value)) * 1.04
  const iw = W - PAD.left - PAD.right
  const ih = H - PAD.top - PAD.bottom
  const slot = iw / n
  const cx = (i: number) => PAD.left + slot * (i + 0.5)
  const y = (v: number) => PAD.top + ih - (v / max) * ih
  const thin = Math.max(3, Math.min(12, Math.round(slot * 0.32 * 2) / 2))
  const thick = Math.min(slot - 3, thin + 6)
  const halo = thick + 8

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
    else if (e.key === "Escape") setPick(null)
    else return
    e.preventDefault()
  }
  const tipLeft = pick !== null ? Math.max(56, Math.min(W - 56, cx(pick))) : 0
  const callout = data.find((d) => d.label === highlight)

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.legend)} aria-hidden>
        {callout ? (
          <span {...stylex.props(styles.key)}>
            <span {...stylex.props(styles.sw, styles.swNow)} />
            {callout.label} · {fmt(callout.value)}
          </span>
        ) : null}
        <span {...stylex.props(styles.hint)}>Hover, tap or use arrow keys</span>
      </div>
      <div ref={stageRef} {...stylex.props(styles.stage)}>
        {pick !== null ? (
          <div {...stylex.props(styles.tip)} style={{ left: tipLeft }} aria-live="polite">
            <span {...stylex.props(styles.tipLabel)}>{data[pick].label}</span>
            <span>{fmt(data[pick].value)}</span>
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
          onPointerLeave={(e) => e.pointerType === "mouse" && setPick(null)}
          onKeyDown={onKey}
          {...stylex.props(styles.svg)}
        >
          <line x1={PAD.left} x2={W - PAD.right} y1={y(0) + 0.5} y2={y(0) + 0.5} stroke="#0C0C0E" strokeOpacity={0.14} />
          {data.map((d, i) => {
            const on = i === pick
            const w = on ? thick : thin
            const top = y(d.value)
            const hi = d.label === highlight
            return (
              <g key={d.label}>
                {on ? <rect x={cx(i) - halo / 2} y={top - 4} width={halo} height={y(0) - top + 4} rx={halo / 2} fill="#F5F5F7" stroke="#E6E6EA" strokeWidth={1} /> : null}
                <rect
                  x={cx(i) - w / 2}
                  y={top}
                  width={w}
                  height={Math.max(w, y(0) - top)}
                  rx={w / 2}
                  fill={on ? "#0C0C0E" : hi ? "#1754EA" : "#C9C9CF"}
                  {...stylex.props(styles.bar, pick !== null && !on && styles.dim)}
                />
              </g>
            )
          })}
          {data.map((d, i) => (
            <text key={`t${d.label}`} x={cx(i)} y={H - 8} textAnchor="middle" {...stylex.props(styles.tick, (i === pick || d.label === highlight) && styles.tickOn)}>
              {d.label}
            </text>
          ))}
        </svg>
      </div>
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
  head: { display: "grid", gap: 4 },
  title: { margin: 0, fontSize: 17, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.25 },
  lede: { margin: 0, fontSize: 13, color: "#66666C" },
  legend: { display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", fontSize: 13, minHeight: 18 },
  key: { display: "inline-flex", alignItems: "center", gap: 8, fontVariantNumeric: "tabular-nums" },
  sw: { width: 3, height: 14, borderRadius: 999 },
  swNow: { backgroundColor: "#1754EA" },
  hint: { marginLeft: "auto", fontSize: 12, color: "#66666C", display: { default: "inline", "@media (max-width: 640px)": "none" } },
  stage: { position: "relative", minWidth: 0 },
  svg: { display: "block", overflow: "visible", touchAction: "pan-y", cursor: "crosshair", borderRadius: 12, outlineColor: "#1754EA", outlineOffset: 4 },
  bar: { transitionProperty: "opacity", transitionDuration: "160ms" },
  dim: { opacity: 0.35 },
  tick: { fontSize: 11, fill: "#66666C", fontFamily: "inherit" },
  tickOn: { fill: "#0C0C0E", fontWeight: 500 },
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
    fontVariantNumeric: "tabular-nums",
  },
  tipLabel: { fontSize: 11, opacity: 0.72, fontWeight: 400 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
