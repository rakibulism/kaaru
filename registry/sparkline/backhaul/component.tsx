import * as stylex from "@stylexjs/stylex"

import type { SparklineProps } from "../_contract"

/** A tiny barcode: thin rounded gray bars that fill their container, the latest one solid blue. */
export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const first = values[0] ?? 0
  const last = values[values.length - 1] ?? 0
  const up = last >= first
  const good = up === upIsGood
  const max = values.length ? Math.max(...values) : 1
  const min = values.length ? Math.min(...values) : 0
  const floor = Math.max(0, min - (max - min) * 1.2)
  return (
    <div {...stylex.props(styles.root)}>
      <span {...stylex.props(styles.micro)}>{label}</span>
      <div {...stylex.props(styles.row)}>
        <span {...stylex.props(styles.current)}>{current}</span>
        <span role="img" aria-label={`${label} trend, ${up ? "rising" : "falling"}, ${good ? "better" : "worse"}`} {...stylex.props(styles.spark)}>
          {values.map((v, i) => (
            <span
              key={i}
              {...stylex.props(styles.bar, i === values.length - 1 && (good ? styles.now : styles.nowBad))}
              style={{ height: `${Math.max(12, ((v - floor) / (max - floor || 1)) * 100)}%` }}
            />
          ))}
        </span>
      </div>
    </div>
  )
}

const styles = stylex.create({
  root: { boxSizing: "border-box", display: "grid", gap: 8, width: "100%", minWidth: 0, color: "#0C0C0E", fontFamily: "inherit" },
  micro: { fontSize: 11, fontWeight: 500, letterSpacing: "0.07em", textTransform: "uppercase", color: "#66666C" },
  row: { display: "flex", alignItems: "flex-end", gap: 14, minWidth: 0 },
  current: { fontSize: 28, fontWeight: 300, letterSpacing: "-0.035em", lineHeight: 1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  spark: { display: "flex", alignItems: "flex-end", gap: 2, flexGrow: 1, minWidth: 40, height: 28 },
  bar: { flexGrow: 1, flexBasis: 0, minWidth: 1, maxWidth: 4, borderRadius: 999, backgroundColor: "#E4E4E8" },
  now: { backgroundColor: "#1754EA" },
  nowBad: { backgroundColor: "#D6336C" },
})
