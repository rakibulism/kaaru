import * as stylex from "@stylexjs/stylex"

import type { SparklineProps } from "../_contract"

const W = 96
const H = 28

/** A label over a thin figure, with a 1.5px trace beside it: teal when the trend is good, burnt orange when it is not. */
export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const rising = values.length > 1 && values[values.length - 1] >= values[0]
  const good = rising === upIsGood
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const x = (i: number) => (i / Math.max(1, values.length - 1)) * (W - 2) + 1
  const y = (v: number) => H - 1 - ((v - min) / span) * (H - 2)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.text)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.current)}>{current}</span>
      </div>
      {values.length > 1 ? (
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden {...stylex.props(styles.svg)}>
          <path d={d} fill="none" stroke={good ? "#2E7F70" : "#BA6519"} strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      ) : null}
    </div>
  )
}

const styles = stylex.create({
  root: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12, minWidth: 0, color: "#1E2812", fontFamily: "inherit", lineHeight: 1.45 },
  text: { display: "grid", gap: 4, minWidth: 0 },
  label: { fontSize: 13, fontWeight: 500 },
  current: { fontSize: 26, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  svg: { display: "block", overflow: "visible", flexShrink: 1, minWidth: 48, maxWidth: "50%" },
})
