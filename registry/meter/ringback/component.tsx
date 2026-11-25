import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

const COUNT = 30

/** A white tile: muted label, light reading, and a row of ink pill dashes; marks are taller dashes. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = Math.max(0, Math.min(100, (value / (max || 1)) * 100))
  const filled = Math.round((pct / 100) * COUNT)
  const markAt = new Set(marks.map((m) => Math.round((m / (max || 1)) * COUNT) - 1))
  return (
    <section {...stylex.props(styles.tile)}>
      <h2 {...stylex.props(styles.label)}>{label}</h2>
      <p {...stylex.props(styles.reading)}>{reading}</p>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(styles.wrap)}>
        <span aria-hidden {...stylex.props(styles.row)} style={{ gridTemplateColumns: `repeat(${COUNT}, minmax(0, 1fr))` }}>
          {Array.from({ length: COUNT }, (_, i) => (
            <span key={i} {...stylex.props(styles.dash, i < filled && styles.on, markAt.has(i) && styles.mark)} />
          ))}
        </span>
      </div>
      {caption ? <p {...stylex.props(styles.note)}>{caption}</p> : null}
    </section>
  )
}

const styles = stylex.create({
  tile: {
    display: "grid",
    alignContent: "start",
    gap: 12,
    minWidth: 0,
    padding: 18,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    color: "#0B0D0E",
    fontFamily: "inherit",
  },
  label: { margin: 0, fontSize: 13, fontWeight: 500, color: "#5F646C" },
  reading: { margin: 0, fontSize: 28, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1.05, fontVariantNumeric: "tabular-nums" },
  wrap: { display: "flex", alignItems: "center", minHeight: 10 },
  row: { display: "grid", columnGap: 3, alignItems: "center", width: "100%" },
  dash: { height: 4, borderRadius: 999, backgroundColor: "#E6E9EF" },
  on: { backgroundColor: "#0B0D0E" },
  mark: { height: 10 },
  note: { margin: 0, fontSize: 12, color: "#5F646C" },
})
