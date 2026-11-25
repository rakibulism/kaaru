import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

const COUNT = 40

/** Tick meter: 40 rounded ticks lit in ink up to the value, amber past the first mark, with taller outlined ticks at each mark. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const frac = max ? Math.max(0, Math.min(1, value / max)) : 0
  const lit = Math.round(frac * COUNT)
  const fracs = marks.filter((m) => max && m > 0 && m <= max).map((m) => m / max)
  const warnFrom = fracs.length ? Math.min(...fracs) : undefined
  return (
    <section {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.label)}>{label}</h2>
        <span {...stylex.props(styles.reading)}>{reading}</span>
      </div>
      <span role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(styles.ticks)}>
        {Array.from({ length: COUNT }, (_, i) => {
          const at = (i + 1) / COUNT
          const mark = fracs.some((m) => Math.abs(m - at) < 0.5 / COUNT)
          const on = i < lit
          const warn = on && warnFrom !== undefined && at > warnFrom
          return <span key={i} {...stylex.props(styles.tick, on && styles.tickOn, warn && styles.tickWarn, mark && styles.tickMark)} />
        })}
      </span>
      {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
    </section>
  )
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "grid",
    gap: 10,
    minWidth: 0,
    padding: 20,
    borderRadius: 24,
    backgroundColor: "#FAFAFA",
    color: "#111214",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  label: { margin: 0, fontSize: 15, fontWeight: 700, lineHeight: 1.3 },
  reading: { fontSize: 15, fontWeight: 600, fontVariantNumeric: "tabular-nums" },
  ticks: { display: "flex", alignItems: "flex-end", gap: 3, width: "100%", height: 26 },
  tick: { boxSizing: "border-box", flexGrow: 1, flexBasis: 0, minWidth: 2, height: "72%", borderRadius: 2, backgroundColor: "#EAEBED" },
  tickOn: { backgroundColor: "#111214" },
  tickWarn: { backgroundColor: "#F5A524" },
  tickMark: { height: "100%", outlineWidth: 1, outlineStyle: "solid", outlineColor: "#A9ABB1", outlineOffset: 1 },
  caption: { margin: 0, fontSize: 13, color: "#5D5F66" },
})
