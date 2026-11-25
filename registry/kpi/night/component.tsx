import { useId } from "react"
import * as stylex from "@stylexjs/stylex"
import { area, curveMonotoneX, line } from "d3-shape"

import type { KpiProps } from "../_contract"

const W = 120
const H = 44

export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  const up = delta >= 0
  const good = up === upIsGood
  return (
    <section {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.text)}>
        <header {...stylex.props(styles.head)}>
          <h2 {...stylex.props(styles.label)}>{label}</h2>
          <p {...stylex.props(styles.comparison)}>{comparison}</p>
        </header>
        <div {...stylex.props(styles.figure)}>
          <span {...stylex.props(styles.value)}>{value}</span>
          {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
        </div>
        <span {...stylex.props(styles.delta, good ? styles.good : styles.bad)}>
          {up ? "+" : "−"}
          {Math.abs(delta).toFixed(1)}%
        </span>
      </div>
      {trend?.length ? <Trend values={trend} /> : null}
    </section>
  )
}

function Trend({ values }: { values: number[] }) {
  const id = useId()
  const min = Math.min(...values)
  const max = Math.max(...values)
  const x = (i: number) => (i / (values.length - 1)) * W
  const y = (v: number) => H - 4 - ((v - min) / (max - min || 1)) * (H - 8)
  const path = line<number>().x((_, i) => x(i)).y(y).curve(curveMonotoneX)(values) ?? ""
  const fill = area<number>().x((_, i) => x(i)).y0(H).y1(y).curve(curveMonotoneX)(values) ?? ""
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden {...stylex.props(styles.trend)}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#9db4ff" stopOpacity={0.28} />
          <stop offset="100%" stopColor="#9db4ff" stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={fill} fill={`url(#${id})`} />
      <path d={path} fill="none" stroke="#9db4ff" strokeWidth={1.5} />
    </svg>
  )
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 16,
    padding: 24,
    minWidth: 0,
    backgroundColor: "#17181b",
    borderRadius: 18,
    color: "#ececee",
    fontFamily: "inherit",
  },
  text: { display: "flex", flexDirection: "column", gap: 14, minWidth: 0 },
  head: { display: "flex", flexDirection: "column", gap: 4 },
  label: { margin: 0, fontSize: 14, fontWeight: 400 },
  comparison: { margin: 0, fontSize: 12, color: "#8d9098" },
  figure: { display: "flex", alignItems: "baseline", gap: 8 },
  value: { fontSize: 40, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  unit: { fontSize: 14, fontWeight: 300, color: "#8d9098" },
  delta: { fontSize: 13, fontVariantNumeric: "tabular-nums" },
  good: { color: "#7fd3a6" },
  bad: { color: "#ff8f84" },
  trend: { flexShrink: 1, minWidth: 60, maxWidth: "45%", height: "auto" },
})
