import { useId } from "react"
import * as stylex from "@stylexjs/stylex"

import type { SparklineProps } from "../_contract"

const W = 120
const H = 34

export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const id = useId().replace(/:/g, "")
  const n = values.length
  const max = Math.max(...values)
  const min = Math.min(...values)
  const x = (i: number) => (n === 1 ? W / 2 : (i / (n - 1)) * W)
  const y = (v: number) => H - 3 - ((v - min) / (max - min || 1)) * (H - 8)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("")
  const good = n < 2 || values[n - 1] >= values[0] === upIsGood
  const color = good ? "#4FBF8F" : "#E65753"
  return (
    <div {...stylex.props(styles.root)}>
      <span {...stylex.props(styles.text)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.current)}>{current}</span>
      </span>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} preserveAspectRatio="none" aria-hidden {...stylex.props(styles.svg)}>
        <defs>
          <linearGradient id={`sp${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.28" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${d}L${W},${H}L0,${H}Z`} fill={`url(#sp${id})`} />
        <path d={d} fill="none" stroke={color} strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        <circle cx={x(n - 1)} cy={y(values[n - 1])} r="2.5" fill={color} />
      </svg>
    </div>
  )
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    minWidth: 0,
    paddingBlock: 12,
    paddingInline: 14,
    borderRadius: 12,
    backgroundColor: "#1B2224",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.06)",
    color: "#F2F4F3",
    fontFamily: "inherit",
  },
  text: { display: "grid", gap: 2, flexShrink: 0 },
  label: { fontSize: 12, color: "#99A8A3", whiteSpace: "nowrap" },
  current: { fontSize: 20, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  svg: { display: "block", flexGrow: 1, minWidth: 60, overflow: "visible" },
})
