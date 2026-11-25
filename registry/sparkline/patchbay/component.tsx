import * as stylex from "@stylexjs/stylex"

import type { SparklineProps } from "../_contract"

/** A black hairline trend beside its label and a thin number. The text states the value; the line is decorative. */
export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const W = 96
  const H = 28
  const ok = values.length > 1
  const min = ok ? Math.min(...values) : 0
  const max = ok ? Math.max(...values) : 1
  const span = max - min || 1
  const x = (i: number) => (i / (values.length - 1)) * (W - 2) + 1
  const y = (v: number) => H - 1 - ((v - min) / span) * (H - 2)
  const d = ok ? values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ") : ""
  const rising = ok && values[values.length - 1] >= values[0]
  const good = rising === upIsGood
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.text)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.value)}>{current}</span>
      </div>
      {ok ? (
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden {...stylex.props(styles.svg)}>
          <path d={d} fill="none" stroke="#141316" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <circle cx={x(values.length - 1)} cy={y(values[values.length - 1])} r={2.5} fill={good ? "#141316" : "#FC524C"} />
        </svg>
      ) : null}
    </div>
  )
}

const styles = stylex.create({
  root: { display: "flex", alignItems: "center", gap: 14, minWidth: 0, color: "#141316", fontFamily: "inherit" },
  text: { display: "grid", gap: 2, flexShrink: 0 },
  label: { fontSize: 13, color: "#66626C" },
  value: { fontSize: 22, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" },
  svg: { display: "block", flexGrow: 1, minWidth: 48, maxWidth: 160, height: 28, overflow: "visible" },
})
