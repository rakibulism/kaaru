import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  return (
    <section {...stylex.props(styles.cell)}>
      <h2 {...stylex.props(styles.label)}>{label}</h2>
      <p {...stylex.props(styles.value)}>
        {value}
        {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
      </p>
      {trend && trend.length > 1 ? <Stemlets values={trend} /> : null}
      <div {...stylex.props(styles.foot)}>
        <span {...stylex.props(styles.sub)}>{comparison}</span>
        <Delta pct={delta} upIsGood={upIsGood} />
      </div>
    </section>
  )
}

/** The trend as tiny stems; the peak is the one in sky blue. */
function Stemlets({ values }: { values: number[] }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const peak = values.indexOf(max)
  return (
    <span aria-hidden {...stylex.props(styles.stemlets)}>
      {values.map((v, i) => (
        <span key={i} {...stylex.props(styles.stemlet, i === peak && styles.stemletPeak, styles.stemletH(18 + ((v - min) / span) * 82))} />
      ))}
    </span>
  )
}

function Delta({ pct, upIsGood }: { pct: number; upIsGood: boolean }) {
  const flat = Math.abs(pct) < 0.05
  const up = pct > 0
  const good = flat ? null : up === upIsGood
  const text = flat ? "No change" : `${up ? "↑" : "↓"} ${Math.abs(pct).toFixed(1)}%`
  return (
    <span {...stylex.props(styles.delta, good === true && styles.good, good === false && styles.bad)}>
      <span aria-hidden>{text}</span>
      <span {...stylex.props(styles.sr)}>
        {flat ? "no change" : `${up ? "up" : "down"} ${Math.abs(pct).toFixed(1)} percent, ${good ? "better" : "worse"}`}
      </span>
    </span>
  )
}

const styles = stylex.create({
  cell: {
    display: "grid",
    alignContent: "space-between",
    gap: 12,
    minWidth: 0,
    padding: { default: 20, [PHONE]: 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 26, [PHONE]: 24 },
    color: "#15142A",
    fontFamily: "inherit",
  },
  label: { margin: 0, fontSize: 14, fontWeight: 400, color: "#5D5C70", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  value: {
    display: "flex",
    alignItems: "baseline",
    margin: 0,
    fontSize: { default: 44, [PHONE]: 38 },
    fontWeight: 300,
    letterSpacing: "-0.04em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },
  unit: { marginLeft: "0.08em", fontSize: "0.5em", letterSpacing: "-0.02em", color: "#5D5C70" },
  stemlets: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 2, height: 30 },
  stemlet: { flex: "1 1 0", maxWidth: 4, borderRadius: 999, backgroundColor: "#15142A", opacity: 0.22 },
  stemletPeak: { opacity: 1, backgroundColor: "#2F7CF6" },
  stemletH: (h: number) => ({ height: `${h}%` }),
  foot: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6, flexWrap: "wrap" },
  sub: { fontSize: 12, color: "#5D5C70" },
  delta: { position: "relative", fontSize: 12, fontWeight: 500, color: "#5D5C70", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" },
  good: { color: "#2B7A4B" },
  bad: { color: "#1D5FD0" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
