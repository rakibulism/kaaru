import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  return (
    <section {...stylex.props(styles.cell)}>
      <div {...stylex.props(styles.top)}>
        <h2 {...stylex.props(styles.label)}>{label}</h2>
        <Delta pct={delta} upIsGood={upIsGood} />
      </div>
      <p {...stylex.props(styles.value)}>
        {value}
        {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
      </p>
      <p {...stylex.props(styles.note)}>{comparison}</p>
      {trend && trend.length > 1 ? (
        <div {...stylex.props(styles.ticks)}>
          <Ticks values={trend} />
        </div>
      ) : null}
    </section>
  )
}

/** Change as a small pill: lime when better, rose when worse. */
function Delta({ pct, upIsGood }: { pct: number; upIsGood: boolean }) {
  const flat = Math.abs(pct) < 0.05
  const up = pct > 0
  const good = flat ? null : up === upIsGood
  const text = flat ? "0%" : `${up ? "+" : "−"}${Math.abs(pct).toFixed(1)}%`
  return (
    <span {...stylex.props(styles.delta, good === true && styles.good, good === false && styles.bad)}>
      <span aria-hidden>{text}</span>
      <span {...stylex.props(styles.sr)}>
        {flat ? "no change" : `${up ? "up" : "down"} ${Math.abs(pct).toFixed(1)} percent, ${good ? "better" : "worse"}`}
      </span>
    </span>
  )
}

/** Thin pill columns: the period's shape, the latest bucket in ink. */
function Ticks({ values }: { values: number[] }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  return (
    <span aria-hidden {...stylex.props(styles.row)}>
      {values.map((v, i) => (
        <span key={i} {...stylex.props(styles.col, i === values.length - 1 && styles.last, styles.size(`${22 + ((v - min) / span) * 78}%`))} />
      ))}
    </span>
  )
}

const styles = stylex.create({
  cell: {
    boxSizing: "border-box",
    display: "grid",
    alignContent: "start",
    gap: 8,
    minWidth: 0,
    padding: 22,
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    color: "#111111",
    fontFamily: "inherit",
  },
  top: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 24 },
  label: { margin: 0, fontSize: 14, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  value: {
    display: "flex",
    alignItems: "baseline",
    gap: 6,
    margin: 0,
    marginTop: 6,
    fontSize: { default: 54, "@media (max-width: 480px)": 38 },
    fontWeight: 300,
    letterSpacing: "-0.05em",
    lineHeight: 0.95,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  },
  unit: { fontSize: 16, fontWeight: 500, letterSpacing: 0, color: "#696969" },
  note: { margin: 0, fontSize: 13, color: "#696969", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  ticks: { display: "flex", marginTop: 8, minHeight: 34, alignItems: "flex-end" },
  row: { display: "flex", alignItems: "flex-end", gap: 3, width: "100%", height: 34 },
  col: { flex: "1 1 0", minWidth: 2, borderRadius: 999, backgroundColor: "#E7E7E3" },
  last: { backgroundColor: "#111111" },
  size: (h: string) => ({ height: h }),
  delta: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    height: 24,
    paddingInline: 9,
    borderRadius: 999,
    backgroundColor: "#F7F8F3",
    color: "#696969",
    fontSize: 12,
    fontWeight: 600,
    whiteSpace: "nowrap",
  },
  good: { backgroundColor: "#DCFF44", color: "#111111" },
  bad: { backgroundColor: "#FCE3DE", color: "#B42318" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
