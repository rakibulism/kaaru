import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

/** A plan-style row on sage glass: the name, a 6px ink bar with cream threshold notches, then a big thin reading. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <section {...stylex.props(styles.tile)}>
      <h2 {...stylex.props(styles.name)}>{label}</h2>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(styles.track)}>
        <span {...stylex.props(styles.bar)} style={{ width: `${pct}%` }} />
        {marks.map((m) => (
          <span key={m} aria-hidden {...stylex.props(styles.mark)} style={{ left: `${Math.max(0, Math.min(100, (m / max) * 100))}%` }} />
        ))}
      </div>
      <p {...stylex.props(styles.foot)}>
        <span {...stylex.props(styles.reading)}>{reading}</span>
        {caption ? <span>{caption}</span> : null}
      </p>
    </section>
  )
}

const styles = stylex.create({
  tile: {
    display: "grid",
    gap: 8,
    minWidth: 0,
    padding: 20,
    backgroundColor: "#E7EBDE",
    borderRadius: 24,
    color: "#1E2812",
    fontFamily: "inherit",
    lineHeight: 1.45,
  },
  name: { margin: 0, fontSize: 14, fontWeight: 500 },
  track: { position: "relative", height: 6, borderRadius: 999, backgroundColor: "rgba(60,70,40,0.12)", overflow: "hidden" },
  bar: { position: "absolute", insetBlock: 0, left: 0, borderRadius: 999, backgroundColor: "#1E2812", transitionProperty: "width", transitionDuration: "220ms" },
  mark: { position: "absolute", insetBlock: 0, width: 2, backgroundColor: "#F7F4EA" },
  foot: { margin: 0, display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 8, flexWrap: "wrap", fontSize: 12, color: "#545E47" },
  reading: { fontSize: 26, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, color: "#1E2812", fontVariantNumeric: "tabular-nums" },
})
