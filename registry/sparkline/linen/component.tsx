"use client"

import { useEffect, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDownRight01Icon, ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import type { SparklineProps } from "../_contract"

const H = 40

/**
 * A figure with its trace: caption, the latest value set firm with an arrow for the direction, then a
 * thin blue line across the full width ending in a dot. A faint dashed line holds the first
 * reading, so the rise or fall reads against where the period began. Worse news is told by weight.
 */
export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(240)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.max(80, Math.round(e.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const n = values.length
  const min = Math.min(...values)
  const span = Math.max(...values) - min || 1
  const x = (i: number) => 3 + (n > 1 ? (i * (w - 6)) / (n - 1) : (w - 6) / 2)
  const y = (v: number) => 4 + (1 - (v - min) / span) * (H - 8)
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")
  const first = values[0] ?? 0
  const last = values[n - 1] ?? 0
  const up = last >= first
  const good = up === upIsGood

  return (
    <div {...stylex.props(s.tile)}>
      <span {...stylex.props(s.label)}>{label}</span>
      <span {...stylex.props(s.value)}>
        {current}
        <span {...stylex.props(s.arrow, !good && s.arrowBad)}>
          <HugeiconsIcon icon={up ? ArrowUpRight01Icon : ArrowDownRight01Icon} size={14} strokeWidth={good ? 1.6 : 2.2} color="currentColor" aria-hidden />
          <span {...stylex.props(s.sr)}>{`${up ? "Trending up" : "Trending down"}, ${good ? "better" : "worse"}`}</span>
        </span>
      </span>
      <div ref={ref} {...stylex.props(s.plot)}>
        {n > 1 ? (
          <svg
            role="img"
            aria-label={`${label}: ${n} readings, latest ${current}`}
            viewBox={`0 0 ${w} ${H}`}
            width={w}
            height={H}
            {...stylex.props(s.svg)}
          >
            <line x1={0} x2={w} y1={y(first)} y2={y(first)} strokeDasharray="3 3" {...stylex.props(s.base)} />
            <polyline points={pts} fill="none" {...stylex.props(s.line)} />
            <circle cx={x(n - 1)} cy={y(last)} r={3} {...stylex.props(s.dot)} />
          </svg>
        ) : null}
      </div>
    </div>
  )
}

const s = stylex.create({
  tile: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    width: "100%",
    boxSizing: "border-box",
    minWidth: 0,
    paddingBlock: 14,
    paddingInline: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.075)",
    backgroundColor: "#FFFFFF",
    color: "#2A3342",
    fontFamily: "inherit",
  },
  label: { fontSize: 12.5, fontWeight: 500, color: "#5E6673", lineHeight: 1.3 },
  value: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
    fontSize: { default: 28, "@media (max-width: 767px)": 24 },
    fontWeight: 500,
    letterSpacing: "-0.025em",
    lineHeight: 1.1,
    fontVariantNumeric: "tabular-nums",
  },
  arrow: { display: "inline-flex", color: "#5E6673" },
  arrowBad: { color: "#2A3342" },
  plot: { marginTop: 6, minWidth: 0, height: 40 },
  svg: { display: "block", overflow: "visible" },
  base: { stroke: "rgba(42,51,66,0.11)", strokeWidth: 1 },
  line: { stroke: "#3284F6", strokeWidth: 1.6, strokeLinejoin: "round", strokeLinecap: "round" },
  dot: { fill: "#3284F6" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
