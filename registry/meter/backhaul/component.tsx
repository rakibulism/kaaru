import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

/** A pill track filled with diagonal blue hatching up to the value, thresholds as ink ticks that overhang it. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = Math.max(0, Math.min(100, (value / (max || 1)) * 100))
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.row)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.reading)}>{reading}</span>
      </div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(styles.track)}>
        <span {...stylex.props(styles.fill)} style={{ width: `${pct}%` }} />
        {marks.map((m) => (
          <span key={m} aria-hidden {...stylex.props(styles.mark)} style={{ left: `${Math.max(0, Math.min(100, (m / (max || 1)) * 100))}%` }} />
        ))}
      </div>
      {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
    </div>
  )
}

const styles = stylex.create({
  root: { boxSizing: "border-box", display: "grid", gap: 9, width: "100%", minWidth: 0, color: "#0C0C0E", fontFamily: "inherit" },
  row: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8, flexWrap: "wrap" },
  label: { fontSize: 14, fontWeight: 500 },
  reading: { fontSize: 15, fontWeight: 400, fontVariantNumeric: "tabular-nums" },
  track: { position: "relative", display: "block", width: "100%", height: 8, borderRadius: 999, backgroundColor: "#F5F5F7" },
  fill: {
    boxSizing: "border-box",
    display: "block",
    height: "100%",
    minWidth: 3,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#5A87F0",
    backgroundImage: "repeating-linear-gradient(135deg, #5A87F0 0 1.5px, transparent 1.5px 4.5px)",
    transitionProperty: "width",
    transitionDuration: "240ms",
  },
  mark: { position: "absolute", top: -4, bottom: -4, width: 2, marginLeft: -1, borderRadius: 999, backgroundColor: "#0C0C0E" },
  caption: { margin: 0, fontSize: 12, color: "#66666C" },
})
