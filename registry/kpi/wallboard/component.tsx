import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  const flat = Math.abs(delta) < 0.05
  const up = delta > 0
  const good = up === upIsGood
  const pct = Math.abs(delta).toFixed(1)
  return (
    <section {...stylex.props(styles.cell)}>
      <header {...stylex.props(styles.top)}>
        <h2 {...stylex.props(styles.label)}>{label}</h2>
        <p {...stylex.props(styles.comparison)}>{comparison}</p>
      </header>
      <div {...stylex.props(styles.mid)}>
        <p {...stylex.props(styles.value)}>
          {value}
          {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
        </p>
        <span {...stylex.props(styles.delta, flat && styles.flat)}>
          <span aria-hidden>{flat ? "No change" : `${up ? "↗" : "↘"} ${pct}%`}</span>
          <span {...stylex.props(styles.sr)}>
            {flat ? "no change" : `${up ? "up" : "down"} ${pct} percent, ${good ? "better" : "worse"}`}
          </span>
        </span>
      </div>
      {trend?.length ? (
        <div {...stylex.props(styles.foot)}>
          <DotMatrix values={trend.slice(-12)} />
        </div>
      ) : null}
    </section>
  )
}

/** Each value is a bottom-aligned column of dots, scaled between the series' low and high. */
function DotMatrix({ values, rows = 4, dot = 5, gap = 3 }: { values: number[]; rows?: number; dot?: number; gap?: number }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const w = values.length * (dot + gap) - gap
  const h = rows * (dot + gap) - gap
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden {...stylex.props(styles.svg)}>
      {values.map((v, i) => {
        const n = Math.max(1, Math.round(((v - min) / (max - min || 1)) * (rows - 1)) + 1)
        return Array.from({ length: n }, (_, j) => (
          <circle key={`${i}-${j}`} cx={i * (dot + gap) + dot / 2} cy={h - j * (dot + gap) - dot / 2} r={dot / 2} />
        ))
      })}
    </svg>
  )
}

const styles = stylex.create({
  cell: {
    display: "grid",
    alignContent: "start",
    gap: 12,
    minWidth: 0,
    paddingBlock: { default: 20, [PHONE]: 16 },
    paddingInline: { default: 22, [PHONE]: 16 },
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    color: "#1B1A1D",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  top: { display: "grid", gap: 2, minHeight: 28 },
  label: { margin: 0, fontSize: 13, fontWeight: 400, color: "#6B6B70" },
  comparison: { margin: 0, fontSize: 12, color: "#6B6B70" },
  mid: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, flexWrap: "wrap" },
  value: {
    margin: 0,
    fontSize: { default: 40, [PHONE]: 30 },
    fontWeight: 300,
    letterSpacing: "-0.04em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },
  unit: { fontSize: 16, fontWeight: 400, letterSpacing: 0, marginLeft: 2, color: "#6B6B70" },
  delta: {
    display: "inline-flex",
    alignItems: "center",
    height: 22,
    paddingInline: 8,
    borderRadius: 999,
    backgroundColor: "#FF6A00",
    color: "#1B1A1D",
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  },
  flat: { backgroundColor: "#F2F2F3", color: "#6B6B70" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
  foot: { display: "flex", alignItems: "center", minHeight: 26 },
  svg: { display: "block", flexShrink: 0, overflow: "visible", fill: "#FF6A00" },
})
