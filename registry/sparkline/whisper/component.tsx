import * as stylex from "@stylexjs/stylex"

import type { SparklineProps } from "../_contract"

const W = 100
const H = 28

export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  if (values.length < 2) return null
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const x = (i: number) => (i / (values.length - 1)) * W
  const y = (v: number) => H - 1 - ((v - min) / span) * (H - 2)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(2)} ${y(v).toFixed(2)}`).join(" ")
  const first = values[0]
  const last = values[values.length - 1]
  const up = last > first
  const flat = last === first
  const good = flat ? null : up === upIsGood

  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.text)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.current)}>
          {current}
          {flat ? null : (
            <span {...stylex.props(styles.dir, good ? styles.good : styles.bad)}>
              <span aria-hidden>{up ? "↑" : "↓"}</span>
              <span {...stylex.props(styles.sr)}>{up ? "trending up" : "trending down"}</span>
            </span>
          )}
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden {...stylex.props(styles.svg)}>
        <path d={d} vectorEffect="non-scaling-stroke" {...stylex.props(styles.line)} />
      </svg>
    </div>
  )
}

const styles = stylex.create({
  root: { display: "flex", alignItems: "center", gap: 14, minWidth: 0, color: "#15142A", fontFamily: "inherit" },
  text: { display: "grid", gap: 2, flexShrink: 0 },
  label: { fontSize: 12, color: "#5D5C70", whiteSpace: "nowrap" },
  current: { display: "inline-flex", alignItems: "baseline", gap: 6, fontSize: 15, fontWeight: 500, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  dir: { position: "relative", fontSize: 12, fontWeight: 500 },
  good: { color: "#2B7A4B" },
  bad: { color: "#1D5FD0" },
  svg: { display: "block", flex: "1 1 auto", minWidth: 48, width: "100%", height: H, overflow: "visible" },
  line: { fill: "none", stroke: "#15142A", strokeWidth: 1.5, strokeLinejoin: "round", strokeLinecap: "round" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
