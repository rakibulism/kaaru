import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

const PHONE = "@media (max-width: 720px)"

/** A white tile: the label and a black change pill on top, a big light figure and the comparison at the foot. */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison }: KpiProps) {
  const up = delta >= 0
  const good = up === upIsGood
  const text = `${up ? "+" : "−"}${Math.abs(delta).toFixed(1)}%`
  return (
    <article {...stylex.props(styles.tile)}>
      <div {...stylex.props(styles.top)}>
        <h2 {...stylex.props(styles.label)}>{label}</h2>
        <span {...stylex.props(styles.wrap)} aria-label={`${up ? "Up" : "Down"} ${Math.abs(delta).toFixed(1)}% ${comparison}${good ? "" : ", worse"}`}>
          <span aria-hidden {...stylex.props(styles.badge, !good && styles.bad)}>
            {text}
          </span>
          {!good ? (
            <span aria-hidden {...stylex.props(styles.word)}>
              worse
            </span>
          ) : null}
        </span>
      </div>
      <div {...stylex.props(styles.foot)}>
        <p {...stylex.props(styles.value)}>
          {value}
          {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
        </p>
        <span {...stylex.props(styles.hint)}>{comparison}</span>
      </div>
    </article>
  )
}

const styles = stylex.create({
  tile: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 24,
    minWidth: 0,
    padding: 22,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    color: "#161616",
    fontFamily: "inherit",
  },
  top: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 8 },
  label: { margin: 0, fontSize: 15, fontWeight: 400 },
  wrap: { display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    height: 24,
    paddingInline: 10,
    borderRadius: 999,
    backgroundColor: "#161616",
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
  },
  bad: { backgroundColor: "#FF5401", color: "#161616" },
  word: { fontSize: 12, color: "#545454" },
  foot: { display: "grid", gap: 8 },
  value: {
    margin: 0,
    fontSize: { default: 40, [PHONE]: 32 },
    fontWeight: 300,
    letterSpacing: "-0.03em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },
  unit: { marginLeft: 2, fontSize: "0.6em", letterSpacing: 0 },
  hint: { fontSize: 13, color: "#545454" },
})
