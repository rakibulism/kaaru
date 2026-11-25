import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** A dark stat tile: gray label, a big thin figure with a small green or yellow tick, then the change and comparison. */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison }: KpiProps) {
  const flat = Math.abs(delta) < 0.05
  const good = flat ? null : delta > 0 === upIsGood
  return (
    <section {...stylex.props(styles.tile)}>
      <h2 {...stylex.props(styles.label)}>{label}</h2>
      <div {...stylex.props(styles.figure)}>
        <span {...stylex.props(styles.valueRow)}>
          <span {...stylex.props(styles.value)}>
            {value}
            {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
          </span>
          <span aria-hidden {...stylex.props(styles.tick, good === false && styles.tickWarn, good === null && styles.tickFlat)} />
        </span>
        <span {...stylex.props(styles.foot)}>
          <span {...stylex.props(styles.delta, good === true && styles.good, good === false && styles.bad)}>
            <span aria-hidden>{flat ? "→" : delta > 0 ? "↑" : "↓"}</span>
            {Math.abs(delta).toFixed(1)}%<span {...stylex.props(styles.sr)}>{good === null ? ", no change" : good ? ", better" : ", worse"}</span>
          </span>
          <span {...stylex.props(styles.vs)}>{comparison}</span>
        </span>
      </div>
    </section>
  )
}

const styles = stylex.create({
  tile: {
    boxSizing: "border-box",
    width: "100%",
    display: "grid",
    gap: 14,
    alignContent: "space-between",
    minWidth: 0,
    minHeight: { default: 168, [PHONE]: 136 },
    padding: { default: 20, [PHONE]: 16 },
    backgroundColor: "#1C1B1F",
    borderRadius: 22,
    color: "#F5F4F2",
    fontFamily: "inherit",
  },
  label: { margin: 0, fontSize: 14, color: "#A6A3AB", fontWeight: 400, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  figure: { display: "grid", gap: 8 },
  valueRow: { display: "flex", alignItems: "flex-start", gap: 4 },
  value: { fontSize: { default: 44, [PHONE]: 36 }, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  unit: { fontSize: "0.55em", letterSpacing: 0, marginLeft: 2 },
  // The small tick after a stat: green when the change is good, yellow when not.
  tick: { width: 3, height: 12, marginTop: 4, borderRadius: 2, backgroundColor: "#6ECC64", flexShrink: 0 },
  tickWarn: { backgroundColor: "#F2C14E" },
  tickFlat: { backgroundColor: "#8A8790" },
  foot: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  delta: { display: "inline-flex", alignItems: "center", gap: 3, fontSize: 12, color: "#A6A3AB", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" },
  good: { color: "#6ECC64", fontWeight: 500 },
  bad: { color: "#F2C14E", fontWeight: 500 },
  vs: { fontSize: 12, color: "#8A8790" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
