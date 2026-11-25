import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

/** Change as a pill: lime when better, warm yellow when worse, gray when flat. The sign and words carry it too. */
function Delta({ pct, upIsGood }: { pct: number; upIsGood: boolean }) {
  const flat = Math.abs(pct) < 0.05
  const up = pct > 0
  const good = flat ? null : up === upIsGood
  const text = flat ? "0%" : `${up ? "+" : "−"}${Math.abs(pct).toFixed(1)}%`
  return (
    <span {...stylex.props(s.delta, good === true && s.good, good === false && s.bad)}>
      <span aria-hidden>{text}</span>
      <span {...stylex.props(s.sr)}>{flat ? "no change" : `${up ? "up" : "down"} ${Math.abs(pct).toFixed(1)} percent, ${good ? "better" : "worse"}`}</span>
    </span>
  )
}

/** A white trace with the last point as a lime "now" dot. */
function Spark({ values, width = 96, height = 28 }: { values: number[]; width?: number; height?: number }) {
  if (values.length < 2) return null
  const min = Math.min(...values)
  const span = Math.max(...values) - min || 1
  const x = (i: number) => (i / (values.length - 1)) * (width - 8) + 4
  const y = (v: number) => height - 4 - ((v - min) / span) * (height - 8)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  const last = values.length - 1
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden {...stylex.props(s.spark)}>
      <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(last)} cy={y(values[last])} r={3.5} fill="#90FF00" stroke="#0B0B0F" strokeWidth={1.25} />
    </svg>
  )
}

/** A translucent tile on a dark ground: label, a big thin figure with its change pill, and the comparison. */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  return (
    <section {...stylex.props(s.tile)}>
      <div {...stylex.props(s.top)}>
        <h2 {...stylex.props(s.label)}>{label}</h2>
        {trend?.length ? <Spark values={trend} /> : null}
      </div>
      <div {...stylex.props(s.valueRow)}>
        <p {...stylex.props(s.value)}>
          {value}
          {unit ? <span {...stylex.props(s.unit)}>{unit}</span> : null}
        </p>
        <Delta pct={delta} upIsGood={upIsGood} />
      </div>
      <p {...stylex.props(s.note)}>{comparison}</p>
    </section>
  )
}

const s = stylex.create({
  tile: {
    display: "grid",
    alignContent: "start",
    gap: 8,
    minWidth: 0,
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#2B3A42",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.18)",
    color: "#FFFFFF",
    fontFamily: "inherit",
    lineHeight: 1.45,
  },
  top: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 },
  label: { margin: 0, fontSize: 15, fontWeight: 400, color: "#FFFFFF" },
  spark: { display: "block", overflow: "visible", flexShrink: 0 },
  valueRow: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" },
  value: { margin: 0, fontSize: 34, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.05, fontVariantNumeric: "tabular-nums" },
  unit: { marginLeft: 2, fontSize: 18, fontWeight: 300, color: "rgba(255,255,255,.8)" },
  note: { margin: 0, fontSize: 13, color: "rgba(255,255,255,.8)" },
  delta: {
    display: "inline-flex",
    alignItems: "center",
    height: 22,
    paddingInline: 8,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.12)",
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  },
  good: { backgroundColor: "#90FF00", color: "#0B0B0F" },
  bad: { backgroundColor: "#FFCB2E", color: "#0B0B0F" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
