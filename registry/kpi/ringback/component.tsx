import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

/** A white tile on the canvas: label, big light figure, the change and an ink sparkline. */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  return (
    <section {...stylex.props(styles.tile)}>
      <h2 {...stylex.props(styles.label)}>{label}</h2>
      <p {...stylex.props(styles.value)}>
        {value}
        {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
      </p>
      <div {...stylex.props(styles.foot)}>
        <span {...stylex.props(styles.delta)}>
          <Delta pct={delta} upIsGood={upIsGood} />
          <span {...stylex.props(styles.vs)}>{comparison}</span>
        </span>
        {trend && trend.length > 1 ? <Spark values={trend} /> : null}
      </div>
    </section>
  )
}

function Delta({ pct, upIsGood }: { pct: number; upIsGood: boolean }) {
  const flat = Math.abs(pct) < 0.05
  const up = pct > 0
  const good = flat ? null : up === upIsGood
  const text = flat ? "No change" : `${up ? "▲" : "▼"} ${Math.abs(pct).toFixed(1)}%`
  return (
    <span {...stylex.props(styles.d, good === true && styles.good, good === false && styles.bad)}>
      <span aria-hidden>{text}</span>
      <span {...stylex.props(styles.sr)}>
        {flat ? "no change" : `${up ? "up" : "down"} ${Math.abs(pct).toFixed(1)} percent, ${good ? "better" : "worse"}`}
      </span>
    </span>
  )
}

function Spark({ values, width = 72, height = 24 }: { values: number[]; width?: number; height?: number }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const x = (i: number) => (i / (values.length - 1)) * (width - 2) + 1
  const y = (v: number) => height - 1 - ((v - min) / span) * (height - 2)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden {...stylex.props(styles.svg)}>
      <path d={d} fill="none" stroke="#0B0D0E" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

const styles = stylex.create({
  tile: {
    display: "grid",
    alignContent: "start",
    gap: 4,
    minWidth: 0,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    color: "#0B0D0E",
    fontFamily: "inherit",
  },
  label: { margin: 0, fontSize: 13, fontWeight: 400, color: "#5F646C" },
  value: { margin: 0, marginTop: 4, fontSize: 34, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" },
  unit: { fontSize: 18, marginLeft: 2, color: "#5F646C" },
  foot: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 8, marginTop: 6 },
  delta: { display: "grid", gap: 1, minWidth: 0 },
  vs: { fontSize: 11, color: "#5F646C" },
  d: { fontSize: 12, fontWeight: 500, color: "#5F646C", whiteSpace: "nowrap" },
  good: { color: "#3F6B00" },
  bad: { color: "#C23A17" },
  svg: { display: "block", overflow: "visible", flexShrink: 0 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
