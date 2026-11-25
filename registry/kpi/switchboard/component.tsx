import { useId } from "react"
import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  return (
    <section {...stylex.props(styles.tile)}>
      <h2 {...stylex.props(styles.label)}>{label}</h2>
      <span {...stylex.props(styles.valueRow)}>
        <span {...stylex.props(styles.value)}>
          {value}
          {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
        </span>
        <Delta value={delta} upIsGood={upIsGood} />
      </span>
      <span {...stylex.props(styles.viz)}>{trend && trend.length > 1 ? <Spark values={trend} /> : null}</span>
      <p {...stylex.props(styles.sub)}>{comparison}</p>
    </section>
  )
}

function Delta({ value, upIsGood }: { value: number; upIsGood: boolean }) {
  const flat = Math.abs(value) < 0.05
  const up = value > 0
  const good = flat ? null : up === upIsGood
  return (
    <span {...stylex.props(styles.delta, good === true && styles.good, good === false && styles.bad)}>
      <span aria-hidden>{flat ? "→" : up ? "↑" : "↓"}</span>
      {Math.abs(value).toFixed(1)}%
      <span {...stylex.props(styles.sr)}>{flat ? " no change" : good ? " better" : " worse"}</span>
    </span>
  )
}

function Spark({ values }: { values: number[] }) {
  const id = useId().replace(/:/g, "")
  const W = 120
  const H = 38
  const max = Math.max(...values)
  const min = Math.min(...values)
  const n = values.length
  const x = (i: number) => (i / (n - 1)) * W
  const y = (v: number) => H - 3 - ((v - min) / (max - min || 1)) * (H - 8)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("")
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} preserveAspectRatio="none" aria-hidden {...stylex.props(styles.svg)}>
      <defs>
        <linearGradient id={`k${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4FBF8F" stopOpacity="0.28" />
          <stop offset="1" stopColor="#4FBF8F" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d}L${W},${H}L0,${H}Z`} fill={`url(#k${id})`} />
      <path d={d} fill="none" stroke="#4FBF8F" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      <circle cx={x(n - 1)} cy={y(values[n - 1])} r="2.5" fill="#4FBF8F" />
    </svg>
  )
}

const styles = stylex.create({
  tile: {
    display: "grid",
    gridTemplateRows: "auto auto 38px auto",
    gap: 10,
    padding: 20,
    minWidth: 0,
    backgroundColor: "#1B2224",
    backgroundImage: "linear-gradient(165deg, rgba(255,255,255,0.035), rgba(255,255,255,0) 60%)",
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.06)",
    color: "#F2F4F3",
    fontFamily: "inherit",
  },
  label: { margin: 0, fontSize: 13, fontWeight: 400, color: "#99A8A3" },
  valueRow: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6, flexWrap: "wrap" },
  value: { fontSize: 30, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" },
  unit: { fontSize: 16, color: "#99A8A3", letterSpacing: 0, marginLeft: 2 },
  viz: { display: "flex", alignItems: "center", minWidth: 0, height: 38 },
  svg: { display: "block", overflow: "visible", height: "100%" },
  sub: { margin: 0, fontSize: 12, color: "#99A8A3" },
  delta: {
    display: "inline-flex",
    alignItems: "center",
    gap: 2,
    height: 22,
    paddingInline: 8,
    borderRadius: 999,
    fontSize: 12,
    color: "#99A8A3",
    backgroundColor: "#252D2F",
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  },
  good: { color: "#3DDC68", backgroundColor: "#1D3E2E" },
  bad: { color: "#FF7A72", backgroundColor: "#43262A" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
