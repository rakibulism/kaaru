import { useId } from "react"
import * as stylex from "@stylexjs/stylex"
import { area, curveMonotoneX, line } from "d3-shape"

import type { SparklineProps } from "../_contract"

export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const id = useId()
  const n = values.length
  const min = Math.min(...values)
  const max = Math.max(...values)
  const x = (i: number) => (n <= 1 ? 50 : (i / (n - 1)) * 100)
  const y = (v: number) => 92 - ((v - min) / (max - min || 1)) * 84
  const first = values[0] ?? 0
  const last = values[n - 1] ?? 0
  const change = first ? ((last - first) / first) * 100 : 0
  const good = change >= 0 === upIsGood

  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.text)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.current)}>{current}</span>
        <span {...stylex.props(styles.change, good ? styles.good : styles.bad)}>
          {change >= 0 ? "+" : "−"}
          {Math.abs(change).toFixed(0)}% this period
        </span>
      </div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden {...stylex.props(styles.svg)}>
        <defs>
          <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#9db4ff" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#9db4ff" stopOpacity={0} />
          </linearGradient>
        </defs>
        <path d={area<number>().x((_, i) => x(i)).y0(100).y1(y).curve(curveMonotoneX)(values) ?? ""} fill={`url(#${id})`} />
        <path
          d={line<number>().x((_, i) => x(i)).y(y).curve(curveMonotoneX)(values) ?? ""}
          fill="none"
          stroke="#9db4ff"
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "stretch",
    gap: 16,
    padding: 16,
    minWidth: 0,
    backgroundColor: "#17181b",
    borderRadius: 14,
    color: "#ececee",
    fontFamily: "inherit",
  },
  text: { display: "flex", flexDirection: "column", gap: 4, minWidth: 0 },
  label: { fontSize: 12, color: "#8d9098", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  current: { fontSize: 24, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" },
  change: { fontSize: 11, fontVariantNumeric: "tabular-nums" },
  good: { color: "#7fd3a6" },
  bad: { color: "#ff8f84" },
  svg: { flex: 1, minWidth: 64, height: 56, alignSelf: "flex-end", overflow: "visible" },
})
