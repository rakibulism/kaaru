"use client"

import { useState, type KeyboardEvent, type PointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

function niceMax(v: number) {
  if (v <= 0) return 1
  const step = Math.pow(10, Math.floor(Math.log10(v))) / 2
  return Math.ceil(v / step) * step
}

export function BarChart({ title, subtitle, data, unit = "", highlight }: BarChartProps) {
  const [active, setActive] = useState<number | null>(null)
  const n = data.length
  const max = niceMax(Math.max(...data.map((d) => d.value)))
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max)
  const y = (v: number) => 100 - (v / max) * 100
  const center = (i: number) => ((i + 0.5) / n) * 100
  const hi = data.findIndex((d) => d.label === highlight)

  const clamp = (i: number) => Math.max(0, Math.min(n - 1, i))
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setActive(clamp(Math.floor(((e.clientX - r.left) / r.width) * n)))
  }
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") setActive((a) => clamp((a ?? -1) + 1))
    else if (e.key === "ArrowLeft") setActive((a) => clamp((a ?? n) - 1))
    else if (e.key === "Escape") setActive(null)
    else return
    e.preventDefault()
  }

  return (
    <section {...stylex.props(styles.root)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>

      <div {...stylex.props(styles.chart)}>
        <div
          tabIndex={0}
          role="group"
          aria-label={`${title}. Use the left and right arrow keys to read values.`}
          onPointerMove={onMove}
          onPointerLeave={() => setActive(null)}
          onFocus={() => setActive((a) => a ?? (hi >= 0 ? hi : 0))}
          onBlur={() => setActive(null)}
          onKeyDown={onKey}
          {...stylex.props(styles.plot)}
        >
          <svg viewBox={`0 0 ${n * 10} 100`} preserveAspectRatio="none" aria-hidden {...stylex.props(styles.svg)}>
            {ticks.map((t) => (
              <line key={t} x1={0} x2={n * 10} y1={y(t)} y2={y(t)} stroke="#e7e3dc" strokeDasharray={t === 0 ? undefined : "2 3"} vectorEffect="non-scaling-stroke" />
            ))}
            {data.map((d, i) => (
              <rect
                key={d.label}
                x={i * 10 + 3}
                width={4}
                y={y(d.value)}
                height={100 - y(d.value)}
                fill={i === hi ? "#1b1a18" : i === active ? "#b3ab9f" : "#ddd7cd"}
              />
            ))}
          </svg>
          {hi >= 0 ? (
            <span aria-hidden {...stylex.props(styles.callout, styles.at(`${center(hi)}%`, `${y(data[hi].value)}%`))}>
              {data[hi].value}
              {unit}
            </span>
          ) : null}
          {active !== null ? (
            <div role="status" {...stylex.props(styles.tip, center(active) > 60 ? styles.tipLeft : styles.tipRight, styles.left(`${center(active)}%`))}>
              <span {...stylex.props(styles.tipTitle)}>{data[active].label}</span>
              <span {...stylex.props(styles.tipValue)}>
                {data[active].value}
                {unit}
              </span>
            </div>
          ) : null}
        </div>
        <div aria-hidden {...stylex.props(styles.yAxis)}>
          {ticks.map((t) => (
            <span key={t} {...stylex.props(styles.yTick, styles.top(`${y(t)}%`))}>
              {t}
              {unit}
            </span>
          ))}
        </div>
        <div aria-hidden {...stylex.props(styles.xAxis)}>
          {data.map((d, i) => (
            <span key={d.label} {...stylex.props(styles.xTick, i === hi && styles.xTickHi)}>
              {d.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    padding: 16,
    minWidth: 0,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#e7e3dc",
    borderRadius: 10,
    color: "#1b1a18",
    fontFamily: "inherit",
  },
  head: { display: "flex", flexDirection: "column", gap: 2 },
  title: { margin: 0, fontSize: 13, fontWeight: 500 },
  subtitle: { margin: 0, fontSize: 12, color: "#8a857d" },
  chart: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 32px",
    gridTemplateRows: "180px 18px",
    columnGap: 8,
    rowGap: 6,
  },
  plot: {
    position: "relative",
    gridColumn: 1,
    gridRow: 1,
    cursor: "default",
    outlineOffset: 4,
    outlineColor: "#1b1a18",
    borderRadius: 2,
    touchAction: "pan-y",
  },
  svg: { position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" },
  callout: {
    position: "absolute",
    transform: "translate(-50%, calc(-100% - 4px))",
    fontSize: 11,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
    pointerEvents: "none",
  },
  tip: {
    position: "absolute",
    top: 0,
    display: "flex",
    alignItems: "baseline",
    gap: 10,
    padding: "6px 10px",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#e7e3dc",
    borderRadius: 8,
    fontSize: 12,
    whiteSpace: "nowrap",
    pointerEvents: "none",
    zIndex: 1,
  },
  tipRight: { transform: "translateX(12px)" },
  tipLeft: { transform: "translateX(calc(-100% - 12px))" },
  tipTitle: { color: "#5d5952" },
  tipValue: { fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  yAxis: { position: "relative", gridColumn: 2, gridRow: 1 },
  yTick: {
    position: "absolute",
    right: 0,
    transform: "translateY(-50%)",
    fontSize: 11,
    color: "#8a857d",
    fontVariantNumeric: "tabular-nums",
  },
  xAxis: { display: "flex", gridColumn: 1, gridRow: 2 },
  xTick: { flex: 1, minWidth: 0, textAlign: "center", fontSize: 11, color: "#8a857d", overflow: "hidden", textOverflow: "ellipsis" },
  xTickHi: { color: "#1b1a18", fontWeight: 500 },
  left: (left: string) => ({ left }),
  top: (top: string) => ({ top }),
  at: (left: string, top: string) => ({ left, top }),
})
