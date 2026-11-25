import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * A small white chip label, a giant thin number with its unit raised, a light caption, then the change
 * and a hairline trend. No box: it floats on the canvas.
 */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  const flat = Math.abs(delta) < 0.05
  const up = delta > 0
  const good = flat ? null : up === upIsGood
  return (
    <section {...stylex.props(styles.item)}>
      <h2 {...stylex.props(styles.chip)}>{label}</h2>
      <p {...stylex.props(styles.value)}>
        {value}
        {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
      </p>
      <p {...stylex.props(styles.sub)}>{comparison}</p>
      <div {...stylex.props(styles.foot)}>
        <span {...stylex.props(styles.delta, good === true && styles.good, good === false && styles.bad)}>
          <span aria-hidden>{flat ? "No change" : `${up ? "▲" : "▼"} ${Math.abs(delta).toFixed(1)}%`}</span>
          <span {...stylex.props(styles.sr)}>
            {flat ? "no change" : `${up ? "up" : "down"} ${Math.abs(delta).toFixed(1)} percent, ${good ? "better" : "worse"} than before`}
          </span>
        </span>
        {trend && trend.length > 1 ? <Spark values={trend} /> : null}
      </div>
    </section>
  )
}

function Spark({ values, width = 64, height = 20 }: { values: number[]; width?: number; height?: number }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const x = (i: number) => (i / (values.length - 1)) * (width - 2) + 1
  const y = (v: number) => height - 1 - ((v - min) / span) * (height - 2)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden {...stylex.props(styles.svg)}>
      <path d={d} fill="none" stroke="#141316" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

const styles = stylex.create({
  item: {
    display: "grid",
    gap: 6,
    alignContent: "start",
    justifyItems: "start",
    minWidth: 0,
    color: "#141316",
    fontFamily: "inherit",
  },
  chip: {
    margin: 0,
    display: "inline-flex",
    alignItems: "center",
    height: 24,
    paddingInline: 10,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.75)",
    fontSize: 12,
    fontWeight: 400,
    color: "#141316",
    whiteSpace: "nowrap",
  },
  value: {
    margin: 0,
    marginTop: 6,
    display: "flex",
    alignItems: "flex-start",
    fontSize: { default: 40, "@media (max-width: 1440px)": 36, [PHONE]: 32 },
    fontWeight: 300,
    letterSpacing: "-0.03em",
    lineHeight: 1.05,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  unit: { fontSize: "0.45em", marginLeft: 3, marginTop: 2, letterSpacing: 0 },
  sub: { margin: 0, fontSize: 13, color: "#66626C" },
  foot: { display: "flex", alignItems: "center", gap: 10, marginTop: 2 },
  delta: { position: "relative", fontSize: 12, fontWeight: 500, color: "#66626C", whiteSpace: "nowrap" },
  good: { color: "#141316" },
  bad: { color: "#C2332E" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
  svg: { display: "block", overflow: "visible" },
})
