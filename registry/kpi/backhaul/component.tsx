import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

/** A hairline white stat: tiny uppercase label, a light 38px figure, a barcode spark ending in blue, a tinted change pill. */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  const flat = Math.abs(delta) < 0.05
  const up = delta > 0
  const good = flat ? null : up === upIsGood
  const max = trend?.length ? Math.max(...trend) : 1
  const min = trend?.length ? Math.min(...trend) : 0
  const floor = Math.max(0, min - (max - min) * 1.2)
  return (
    <section {...stylex.props(styles.stat)}>
      <h2 {...stylex.props(styles.micro)}>{label}</h2>
      <p {...stylex.props(styles.value)}>
        {value}
        {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
      </p>
      {trend && trend.length > 1 ? (
        <span aria-hidden {...stylex.props(styles.spark)}>
          {trend.map((v, i) => (
            <span
              key={i}
              {...stylex.props(styles.sparkBar, i === trend.length - 1 && styles.sparkNow)}
              style={{ height: `${Math.max(12, ((v - floor) / (max - floor || 1)) * 100)}%` }}
            />
          ))}
        </span>
      ) : null}
      <div {...stylex.props(styles.foot)}>
        <span {...stylex.props(styles.delta, good === true && styles.good, good === false && styles.bad)}>
          <span aria-hidden>{flat ? "No change" : `${up ? "▲" : "▼"} ${Math.abs(delta).toFixed(1)}%`}</span>
          <span {...stylex.props(styles.sr)}>{flat ? "no change" : `${up ? "up" : "down"} ${Math.abs(delta).toFixed(1)} percent, ${good ? "better" : "worse"}`}</span>
        </span>
        <span {...stylex.props(styles.note)}>{comparison}</span>
      </div>
    </section>
  )
}

const styles = stylex.create({
  stat: {
    position: "relative",
    boxSizing: "border-box",
    display: "grid",
    gap: 10,
    alignContent: "start",
    width: "100%",
    minWidth: 0,
    padding: 22,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E6E6EA",
    borderRadius: 22,
    color: "#0C0C0E",
    fontFamily: "inherit",
  },
  micro: { margin: 0, fontSize: 11, fontWeight: 500, letterSpacing: "0.07em", textTransform: "uppercase", color: "#66666C" },
  value: {
    margin: 0,
    display: "flex",
    alignItems: "baseline",
    gap: 6,
    fontSize: { default: 38, "@media (max-width: 860px)": 36 },
    fontWeight: 300,
    letterSpacing: "-0.035em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },
  unit: { fontSize: 14, fontWeight: 400, letterSpacing: 0, color: "#66666C" },
  spark: { display: "flex", alignItems: "flex-end", gap: 2, height: 28 },
  sparkBar: { flexGrow: 1, flexBasis: 0, minWidth: 1, maxWidth: 4, borderRadius: 999, backgroundColor: "#E4E4E8" },
  sparkNow: { backgroundColor: "#1754EA" },
  foot: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  delta: {
    display: "inline-flex",
    alignItems: "center",
    height: 24,
    paddingInline: 8,
    borderRadius: 999,
    backgroundColor: "#F5F5F7",
    color: "#66666C",
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  good: { backgroundColor: "#E4F7EA", color: "#13803A" },
  bad: { backgroundColor: "#FCE8F1", color: "#C2255C" },
  note: { fontSize: 12.5, color: "#66666C" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
