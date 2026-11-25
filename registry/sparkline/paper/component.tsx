import * as stylex from "@stylexjs/stylex"
import { curveMonotoneX, line } from "d3-shape"

import type { SparklineProps } from "../_contract"

export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const n = values.length
  const min = Math.min(...values)
  const max = Math.max(...values)
  const x = (i: number) => (n <= 1 ? 50 : (i / (n - 1)) * 100)
  const y = (v: number) => 90 - ((v - min) / (max - min || 1)) * 80
  const first = values[0] ?? 0
  const last = values[n - 1] ?? 0
  const change = first ? ((last - first) / first) * 100 : 0
  const good = change >= 0 === upIsGood

  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.top)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.change, good ? styles.good : styles.bad)}>
          {change >= 0 ? "+" : "−"}
          {Math.abs(change).toFixed(0)}%
        </span>
      </div>
      <span {...stylex.props(styles.current)}>{current}</span>
      <div {...stylex.props(styles.plot)}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden {...stylex.props(styles.svg)}>
          <path
            d={line<number>().x((_, i) => x(i)).y(y).curve(curveMonotoneX)(values) ?? ""}
            fill="none"
            stroke="#1b1a18"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span aria-hidden {...stylex.props(styles.dot, styles.at(`${x(n - 1)}%`, `${y(last)}%`))} />
      </div>
    </div>
  )
}

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column", gap: 4, minWidth: 0, color: "#1b1a18", fontFamily: "inherit" },
  top: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 },
  label: { fontSize: 12, color: "#8a857d", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  change: { fontSize: 11, fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  good: { color: "#1f7a4d" },
  bad: { color: "#b8382c" },
  current: { fontSize: 18, fontWeight: 400, letterSpacing: "-0.01em", fontVariantNumeric: "tabular-nums" },
  plot: { position: "relative", height: 32, marginTop: 4, marginRight: 4 },
  svg: { position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" },
  dot: {
    position: "absolute",
    width: 5,
    height: 5,
    borderRadius: "50%",
    backgroundColor: "#1b1a18",
    transform: "translate(-50%, -50%)",
  },
  at: (left: string, top: string) => ({ left, top }),
})
