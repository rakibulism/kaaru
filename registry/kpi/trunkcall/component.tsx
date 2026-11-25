import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

/** One sage glass tile: label, a big thin figure with a light unit, a teal trace, then the comparison and change. */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  return (
    <section {...stylex.props(styles.tile)}>
      <h2 {...stylex.props(styles.label)}>{label}</h2>
      <div {...stylex.props(styles.value)}>
        <p {...stylex.props(styles.figure)}>
          {value}
          {unit ? (
            <>
              {" "}
              <span {...stylex.props(styles.unit)}>{unit}</span>
            </>
          ) : null}
        </p>
        {trend && trend.length > 1 ? <Trace values={trend} /> : null}
      </div>
      <p {...stylex.props(styles.meta)}>
        <span {...stylex.props(styles.hint)}>{comparison}</span>
        <Delta pct={delta} upIsGood={upIsGood} />
      </p>
    </section>
  )
}

function Delta({ pct, upIsGood }: { pct: number; upIsGood: boolean }) {
  const flat = Math.abs(pct) < 0.05
  const up = pct > 0
  const good = flat ? null : up === upIsGood
  const text = flat ? "No change" : `${up ? "▲" : "▼"} ${Math.abs(pct).toFixed(1)}%`
  return (
    <span {...stylex.props(styles.delta, good === true && styles.good, good === false && styles.bad)}>
      <span aria-hidden>{text}</span>
      <span {...stylex.props(styles.sr)}>
        {flat ? "no change" : `${up ? "up" : "down"} ${Math.abs(pct).toFixed(1)} percent, ${good ? "better" : "worse"} than the previous period`}
      </span>
    </span>
  )
}

function Trace({ values, width = 84, height = 28 }: { values: number[]; width?: number; height?: number }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const x = (i: number) => (i / (values.length - 1)) * (width - 2) + 1
  const y = (v: number) => height - 1 - ((v - min) / span) * (height - 2)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden {...stylex.props(styles.svg)}>
      <path d={d} fill="none" stroke="#2E7F70" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

const styles = stylex.create({
  tile: {
    display: "grid",
    gap: 6,
    alignContent: "start",
    minWidth: 0,
    paddingBlock: 16,
    paddingInline: 20,
    backgroundColor: "#E7EBDE",
    borderRadius: 24,
    color: "#1E2812",
    fontFamily: "inherit",
    lineHeight: 1.45,
  },
  label: { margin: 0, fontSize: 13, fontWeight: 500, color: "#1E2812" },
  value: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 8, flexWrap: "wrap", paddingBottom: 2 },
  figure: {
    margin: 0,
    display: "inline-flex",
    alignItems: "baseline",
    fontSize: 34,
    fontWeight: 300,
    letterSpacing: "-0.03em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },
  unit: { marginLeft: "0.28em", fontSize: "0.42em", fontWeight: 400, letterSpacing: 0, color: "#545E47" },
  svg: { display: "block", overflow: "visible" },
  meta: { margin: 0, display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" },
  hint: { fontSize: 12, color: "#545E47" },
  delta: { fontSize: 12, fontWeight: 500, color: "#545E47", whiteSpace: "nowrap" },
  good: { color: "#3B6B1E" },
  bad: { color: "#94420F" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
