import * as stylex from "@stylexjs/stylex"

import type { SparklineProps } from "../_contract"

const W = 96
const H = 28

/** A muted label and a thin figure, with a small ink trace whose latest point is a lime "now" dot. */
export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const min = Math.min(...values)
  const span = Math.max(...values) - min || 1
  const x = (i: number) => (i / Math.max(1, values.length - 1)) * (W - 8) + 4
  const y = (v: number) => H - 4 - ((v - min) / span) * (H - 8)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  const last = values.length - 1
  const rising = values.length > 1 && values[last] >= values[0]
  const good = rising === upIsGood
  return (
    <div {...stylex.props(s.root)}>
      <div {...stylex.props(s.text)}>
        <span {...stylex.props(s.label)}>{label}</span>
        <span {...stylex.props(s.value)}>{current}</span>
      </div>
      {values.length > 1 ? (
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${label}, ${rising ? "rising" : "falling"}, ${good ? "better" : "worse"}`} {...stylex.props(s.svg)}>
          <path d={d} fill="none" stroke="#0B0B0F" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={x(last)} cy={y(values[last])} r={3.5} fill={good ? "#90FF00" : "#FFCB2E"} stroke="#0B0B0F" strokeWidth={1.25} />
        </svg>
      ) : null}
    </div>
  )
}

const s = stylex.create({
  root: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12, minWidth: 0, color: "#0B0B0F", fontFamily: "inherit", lineHeight: 1.45 },
  text: { display: "grid", gap: 4, minWidth: 0 },
  label: { fontSize: 13, color: "#5E5D63", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  value: { fontSize: 26, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  svg: { display: "block", flexShrink: 1, minWidth: 48, maxWidth: "50%", height: "auto", overflow: "visible" },
})
