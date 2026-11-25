import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

/** The hero tile: solid acid lime, dark ink, a bold figure and a dark-tinted change chip. */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  const flat = Math.abs(delta) < 0.05
  const up = delta > 0
  const good = flat ? null : up === upIsGood
  return (
    <section {...stylex.props(styles.tile)}>
      <h2 {...stylex.props(styles.label)}>{label}</h2>
      <p {...stylex.props(styles.value)}>
        {value}
        {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
      </p>
      {trend && trend.length > 1 ? <Ticks values={trend} /> : null}
      <div {...stylex.props(styles.foot)}>
        <span {...stylex.props(styles.delta)}>
          <span aria-hidden>{flat ? "→" : up ? "↑" : "↓"}</span>
          {Math.abs(delta).toFixed(1)}%
          <span {...stylex.props(styles.sr)}>{flat ? " no change" : good ? " better" : " worse"}</span>
        </span>
        <span {...stylex.props(styles.sub)}>{comparison}</span>
      </div>
    </section>
  )
}

/** Recent points as short dark bars, so the trend reads on the lime without a series color. */
function Ticks({ values }: { values: number[] }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  return (
    <span aria-hidden {...stylex.props(styles.ticks)}>
      {values.map((v, i) => (
        <span key={i} {...stylex.props(styles.tick, styles.h(20 + ((v - min) / (max - min || 1)) * 80), i === values.length - 1 && styles.tickLast)} />
      ))}
    </span>
  )
}

const styles = stylex.create({
  tile: {
    display: "grid",
    gap: 10,
    alignContent: "start",
    minWidth: 0,
    padding: 24,
    backgroundColor: "#d7ff00",
    borderRadius: 28,
    color: "#121212",
    fontFamily: "inherit",
  },
  label: { margin: 0, fontSize: 14, fontWeight: 500 },
  value: { margin: 0, display: "flex", alignItems: "baseline", gap: 4, fontSize: 34, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" },
  unit: { fontSize: 15, fontWeight: 500, letterSpacing: 0 },
  ticks: { display: "flex", alignItems: "flex-end", gap: 3, height: 28 },
  tick: { flexGrow: 1, maxWidth: 8, borderRadius: 2, backgroundColor: "rgba(18,18,18,0.28)" },
  tickLast: { backgroundColor: "#121212" },
  h: (pct: number) => ({ height: `${pct}%` }),
  foot: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  delta: {
    display: "inline-flex",
    alignItems: "center",
    gap: 3,
    height: 22,
    paddingInline: 8,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.14)",
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  },
  sub: { fontSize: 13, color: "#4a5400" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" },
})
