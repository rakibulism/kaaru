import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

/**
 * A frosted glass tile: the label in muted text, a big thin figure, and at the foot the change as
 * a small tinted "↑ 2.1%" pill (arrow and words, never color alone) beside an ink sparkline.
 */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  return (
    <section {...stylex.props(styles.tile)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.label)}>{label}</h2>
        <p {...stylex.props(styles.comparison)}>{comparison}</p>
      </header>
      <p {...stylex.props(styles.value)}>
        {value}
        {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
      </p>
      <div {...stylex.props(styles.foot)}>
        <Delta pct={delta} upIsGood={upIsGood} />
        {trend && trend.length > 1 ? <Sparkline values={trend} /> : null}
      </div>
    </section>
  )
}

function Delta({ pct, upIsGood }: { pct: number; upIsGood: boolean }) {
  const flat = Math.abs(pct) < 0.05
  const up = pct > 0
  const good = up === upIsGood
  const text = flat ? "No change" : `${up ? "↑" : "↓"} ${Math.abs(pct).toFixed(1)}%`
  return (
    <span {...stylex.props(styles.delta)}>
      <span aria-hidden>{text}</span>
      <span {...stylex.props(styles.sr)}>
        {flat ? "no change" : `${up ? "up" : "down"} ${Math.abs(pct).toFixed(1)} percent, ${good ? "better" : "worse"} than the previous period`}
      </span>
    </span>
  )
}

function Sparkline({ values, width = 84, height = 28 }: { values: number[]; width?: number; height?: number }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const x = (i: number) => (i / (values.length - 1)) * (width - 2) + 1
  const y = (v: number) => height - 1 - ((v - min) / span) * (height - 2)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden {...stylex.props(styles.spark)}>
      <path d={d} fill="none" stroke="#1E1214" strokeWidth={1.75} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

const styles = stylex.create({
  tile: {
    boxSizing: "border-box",
    position: "relative",
    display: "grid",
    gridTemplateRows: "auto 1fr auto",
    alignContent: "start",
    gap: 10,
    minWidth: 0,
    minHeight: 168,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.6)",
    backgroundColor: "rgba(255,255,255,.5)",
    backdropFilter: "blur(28px) saturate(150%)",
    WebkitBackdropFilter: "blur(28px) saturate(150%)",
    color: "#1E1214",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2, minWidth: 0 },
  label: { margin: 0, fontSize: 14, fontWeight: 400, color: "#5E4A4C" },
  comparison: { margin: 0, fontSize: 12, color: "#5E4A4C", opacity: 0.85 },
  value: {
    margin: 0,
    alignSelf: "end",
    fontSize: "clamp(30px, 2.6vw, 42px)",
    fontWeight: 250,
    letterSpacing: "-0.035em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  unit: { marginLeft: 4, fontSize: "0.5em", letterSpacing: 0, color: "#5E4A4C" },
  foot: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 28 },
  delta: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    height: 26,
    paddingInline: 10,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.55)",
    fontSize: 12,
    fontWeight: 600,
    color: "#1E1214",
    whiteSpace: "nowrap",
  },
  spark: { display: "block", overflow: "visible", flexShrink: 1, minWidth: 0 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
