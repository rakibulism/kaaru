import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

/** A solid ink run with a mint cap, the rest of the track hatched, thresholds as thin ink ticks. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = Math.max(0, Math.min(100, (value / (max || 1)) * 100))
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.row)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <strong {...stylex.props(styles.reading)}>{reading}</strong>
      </div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(styles.track)}>
        <span {...stylex.props(styles.bar)} style={{ width: `${pct}%` }}>
          <span {...stylex.props(styles.cap)} />
        </span>
        {marks.map((m) => (
          <span key={m} aria-hidden {...stylex.props(styles.mark)} style={{ left: `${Math.max(0, Math.min(100, (m / (max || 1)) * 100))}%` }} />
        ))}
      </div>
      {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
    </div>
  )
}

const styles = stylex.create({
  root: { boxSizing: "border-box", display: "grid", gap: 10, width: "100%", minWidth: 0, color: "#0A0A0A", fontFamily: "inherit" },
  row: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, flexWrap: "wrap", fontSize: 13 },
  label: { fontSize: 13, fontWeight: 400 },
  reading: { fontSize: 18, fontWeight: 300, fontVariantNumeric: "tabular-nums" },
  track: {
    position: "relative",
    height: 10,
    borderRadius: 3,
    backgroundColor: "#ECECEC",
    backgroundImage: "repeating-linear-gradient(90deg, #B9B9B9 0 1px, transparent 1px 5px)",
  },
  bar: { position: "absolute", insetBlock: 0, left: 0, display: "flex", justifyContent: "flex-end", borderRadius: 3, backgroundColor: "#0A0A0A" },
  cap: { width: 6, height: "100%", borderRadius: 2, backgroundColor: "#76FB91", outlineWidth: 1, outlineStyle: "solid", outlineColor: "#0A0A0A" },
  mark: { position: "absolute", top: -3, bottom: -3, width: 1.5, marginLeft: -0.75, backgroundColor: "#0A0A0A", borderRadius: 999 },
  caption: { margin: 0, fontSize: 12, fontWeight: 300, color: "#5A5A5A" },
})
