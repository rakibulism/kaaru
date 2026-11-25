import * as stylex from "@stylexjs/stylex"

import type { SparklineProps } from "../_contract"

const ROWS = 4
const DOT = 5
const GAP = 3

/** The trend as a dot matrix: each value is a bottom-aligned column of dots. */
export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const w = values.length * (DOT + GAP) - GAP
  const h = ROWS * (DOT + GAP) - GAP
  const up = values[values.length - 1] >= values[0]
  const good = up === upIsGood
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.text)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.current)}>
          {current}
          <span {...stylex.props(styles.arrow, good ? styles.good : styles.bad)} aria-label={up ? "trending up" : "trending down"}>
            {up ? "↗" : "↘"}
          </span>
        </span>
      </div>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden {...stylex.props(styles.svg)}>
        {values.map((v, i) => {
          const n = Math.max(1, Math.round(((v - min) / (max - min || 1)) * (ROWS - 1)) + 1)
          return Array.from({ length: n }, (_, j) => (
            <circle
              key={`${i}-${j}`}
              cx={i * (DOT + GAP) + DOT / 2}
              cy={h - j * (DOT + GAP) - DOT / 2}
              r={DOT / 2}
              {...stylex.props(styles.dot)}
            />
          ))
        })}
      </svg>
    </div>
  )
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 16,
    minWidth: 0,
    color: "#1B1A1D",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  text: { display: "grid", gap: 2, minWidth: 0 },
  label: { fontSize: 13, color: "#6B6B70", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  current: { display: "inline-flex", alignItems: "baseline", gap: 6, fontSize: 22, fontWeight: 300, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" },
  arrow: { fontSize: 14, fontWeight: 500, letterSpacing: 0 },
  good: { color: "#276B4D" },
  bad: { color: "#C2410C" },
  svg: { display: "block", flexShrink: 1, minWidth: 0, maxWidth: "60%", height: "auto", overflow: "visible" },
  dot: { fill: "#FF6A00" },
})
