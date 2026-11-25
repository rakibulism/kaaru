import * as stylex from "@stylexjs/stylex"

import type { SparklineProps } from "../_contract"

/** An ink hairline trend beside its number; the change since the first point is said in words. */
export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const width = 96
  const height = 28
  const ok = values.length > 1
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const x = (i: number) => (i / Math.max(1, values.length - 1)) * (width - 2) + 1
  const y = (v: number) => height - 1 - ((v - min) / span) * (height - 2)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  const first = values[0] ?? 0
  const last = values[values.length - 1] ?? 0
  const up = last >= first
  const good = up === upIsGood
  return (
    <div {...stylex.props(styles.row)}>
      <div {...stylex.props(styles.text)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.current)}>{current}</span>
      </div>
      {ok ? (
        <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label={`${label}, trending ${up ? "up" : "down"}`} {...stylex.props(styles.svg)}>
          <path d={d} fill="none" stroke="#0B0D0E" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <circle cx={x(values.length - 1)} cy={y(last)} r={2.5} fill={good ? "#C3FF00" : "#F04820"} stroke="#0B0D0E" strokeWidth={1} />
        </svg>
      ) : null}
    </div>
  )
}

const styles = stylex.create({
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
    minWidth: 0,
    paddingBlock: 14,
    paddingInline: 18,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    color: "#0B0D0E",
    fontFamily: "inherit",
  },
  text: { display: "grid", gap: 2, minWidth: 0 },
  label: { fontSize: 13, color: "#5F646C", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  current: { fontSize: 22, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" },
  svg: { display: "block", overflow: "visible", width: 96, maxWidth: "45%", height: 28, flexShrink: 1 },
})
