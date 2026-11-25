"use client"

import { useEffect, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { SparklineProps } from "../_contract"

const H = 28

/** A hairline ink trend on a dotted baseline that ends on a yellow dot; the figure sits thin beside it. */
export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [W, setW] = useState(96)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(40, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const first = values[0] ?? 0
  const lastV = values[values.length - 1] ?? 0
  const up = lastV >= first
  const good = up === upIsGood
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const x = (i: number) => (i / Math.max(1, values.length - 1)) * (W - 8) + 2
  const y = (v: number) => H - 4 - ((v - min) / span) * (H - 8)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  const last = values.length - 1
  return (
    <div {...stylex.props(styles.root)}>
      <span {...stylex.props(styles.label)}>{label}</span>
      <div {...stylex.props(styles.row)}>
        <span {...stylex.props(styles.current)}>{current}</span>
        <div ref={ref} {...stylex.props(styles.chart)}>
          {values.length > 1 ? (
            <svg
              width={W}
              height={H}
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-label={`${label} trend, ${up ? "rising" : "falling"}, ${good ? "better" : "worse"}`}
              {...stylex.props(styles.svg)}
            >
              <line x1={0} x2={W} y1={H - 1} y2={H - 1} stroke="#DCDCD7" strokeWidth={1} strokeDasharray="1 3" />
              <path d={d} fill="none" stroke="#0A0A0A" strokeWidth={1.25} strokeLinejoin="round" strokeLinecap="round" />
              <circle cx={x(last)} cy={y(values[last])} r={3.5} fill={good ? "#F1F42B" : "#FFFFFF"} stroke="#0A0A0A" strokeWidth={1} />
            </svg>
          ) : null}
        </div>
      </div>
    </div>
  )
}

const styles = stylex.create({
  root: { boxSizing: "border-box", display: "grid", gap: 6, width: "100%", minWidth: 0, color: "#0A0A0A", fontFamily: "inherit" },
  label: { fontSize: 13, color: "#62625C" },
  row: { display: "flex", alignItems: "flex-end", gap: 12, minWidth: 0 },
  current: { fontSize: 26, fontWeight: 300, letterSpacing: "-0.035em", lineHeight: 1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  chart: { flexGrow: 1, minWidth: 40, height: H },
  svg: { display: "block", overflow: "visible" },
})
