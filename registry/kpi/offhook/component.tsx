import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * One cell of the white number strip: the label and change on one line, a big light figure,
 * then this period and the comparison period as two bars on the same scale. The "now" bar turns
 * off-hook red only when the change is worse.
 */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison }: KpiProps) {
  const flat = Math.abs(delta) < 0.05
  const up = delta > 0
  const worse = !flat && up !== upIsGood
  // Prior period relative to now, from the percent change.
  const ratio = Math.max(0, 1 + delta / 100)
  const top = Math.max(ratio, 1) || 1
  const nowW = (ratio / top) * 100
  const prevW = (1 / top) * 100
  const pct = Math.abs(delta).toFixed(1)
  return (
    <section {...stylex.props(styles.cell)}>
      <div {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.label)}>{label}</h2>
        <p {...stylex.props(styles.delta, !flat && (worse ? styles.bad : styles.good))}>
          <span aria-hidden>{flat ? "No change" : `${up ? "+" : "−"}${pct}%`}</span>
          <span {...stylex.props(styles.sr)}>
            {flat ? "no change" : `${up ? "up" : "down"} ${pct} percent, ${worse ? "worse" : "better"} ${comparison}`}
          </span>
        </p>
      </div>
      <p {...stylex.props(styles.value)}>
        {value}
        {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
      </p>
      <div aria-hidden {...stylex.props(styles.pair)}>
        <span {...stylex.props(styles.track)}>
          <span {...stylex.props(styles.bar, worse ? styles.barBad : styles.barNow, styles.w(nowW))} />
        </span>
        <span {...stylex.props(styles.track)}>
          <span {...stylex.props(styles.bar, styles.barPrev, styles.w(prevW))} />
        </span>
      </div>
      <p {...stylex.props(styles.caption)}>
        <span aria-hidden {...stylex.props(styles.capSwatch)} />
        {comparison}
      </p>
    </section>
  )
}

const styles = stylex.create({
  cell: {
    display: "grid",
    gap: 12,
    alignContent: "start",
    minWidth: 0,
    paddingBlock: { default: 22, [PHONE]: 16 },
    paddingInline: { default: 24, [PHONE]: 16 },
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 28, [PHONE]: 24 },
    color: "#141312",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8, minWidth: 0 },
  label: {
    margin: 0,
    fontSize: 14,
    fontWeight: 400,
    color: "#5F5D57",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  delta: { margin: 0, fontSize: 13, fontWeight: 600, color: "#5F5D57", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" },
  good: { color: "#2F6B3A" },
  bad: { color: "#C2321E" },
  value: {
    margin: 0,
    fontSize: { default: 44, [PHONE]: 30 },
    fontWeight: 300,
    letterSpacing: "-0.03em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },
  unit: { marginLeft: 2, fontSize: "0.5em", letterSpacing: 0, color: "#5F5D57" },
  pair: { display: "grid", gap: 5, marginTop: 4 },
  track: { display: "block", height: 6 },
  bar: { display: "block", height: "100%", borderRadius: 999, transitionProperty: "width", transitionDuration: "220ms" },
  w: (pct: number) => ({ width: `${pct.toFixed(2)}%` }),
  barNow: { backgroundColor: "#141312" },
  barBad: { backgroundColor: "#E1382D" },
  barPrev: { backgroundColor: "#CFCCC3" },
  caption: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    margin: 0,
    fontSize: 12,
    color: "#5F5D57",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  capSwatch: { width: 10, height: 4, flexShrink: 0, borderRadius: 999, backgroundColor: "#CFCCC3" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
