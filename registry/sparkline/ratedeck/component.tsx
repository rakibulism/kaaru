import * as stylex from "@stylexjs/stylex"

import type { SparklineProps } from "../_contract"

const H = 28

/**
 * A trend as a row of hairline ticks in faint gray-teal, the latest tick in green when the move is
 * good and coral when it isn't. Fills its container's width.
 */
export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const n = values.length
  const min = Math.min(...values)
  const span = Math.max(...values) - min || 1
  const rising = n > 1 && values[n - 1] >= values[n - 2]
  const lastFill = rising === upIsGood ? "#327341" : "#F04452"
  return (
    <div {...stylex.props(s.root)}>
      <div {...stylex.props(s.text)}>
        <span {...stylex.props(s.label)}>{label}</span>
        <span {...stylex.props(s.current)}>{current}</span>
      </div>
      {n > 1 ? (
        <svg width="100%" height={H} aria-hidden {...stylex.props(s.svg)}>
          {values.map((v, i) => {
            const h = 4 + ((v - min) / span) * (H - 4)
            const last = i === n - 1
            return <rect key={i} x={`${(i / (n - 1)) * 98.5}%`} y={H - h} width={1.5} height={h} rx={0.75} fill={last ? lastFill : "#B9C3C5"} />
          })}
        </svg>
      ) : null}
    </div>
  )
}

const s = stylex.create({
  root: { display: "flex", alignItems: "flex-end", gap: 14, minWidth: 0, width: "100%", color: "#0E1515", fontFamily: "inherit", fontSize: 14, lineHeight: 1.45 },
  text: { display: "grid", gap: 2, flexShrink: 0 },
  label: { fontSize: 13, color: "#556265", whiteSpace: "nowrap" },
  current: { fontSize: 20, fontWeight: 400, letterSpacing: "-0.01em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  svg: { display: "block", flexGrow: 1, minWidth: 40, overflow: "visible" },
})
