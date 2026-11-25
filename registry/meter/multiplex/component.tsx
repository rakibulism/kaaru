import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

/** A thin rounded ink bar on a warm gray track; thresholds cut through it as white notches. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = Math.max(0, Math.min(100, (value / (max || 1)) * 100))
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.row)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.reading)}>{reading}</span>
      </div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(styles.track)}>
        <span {...stylex.props(styles.bar)} style={{ width: `${pct}%` }} />
        {marks.map((m) => (
          <span key={m} aria-hidden {...stylex.props(styles.mark)} style={{ left: `${Math.max(0, Math.min(100, (m / (max || 1)) * 100))}%` }} />
        ))}
      </div>
      {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
    </div>
  )
}

const styles = stylex.create({
  root: { boxSizing: "border-box", display: "grid", gap: 8, width: "100%", minWidth: 0, color: "#0A0A0A", fontFamily: "inherit" },
  row: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, flexWrap: "wrap", fontSize: 14 },
  label: { color: "#62625C" },
  reading: { fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  track: { position: "relative", height: 6, borderRadius: 999, backgroundColor: "#E3E3DE", overflow: "hidden" },
  bar: { position: "absolute", insetBlock: 0, left: 0, borderRadius: 999, backgroundColor: "#0A0A0A" },
  mark: { position: "absolute", insetBlock: 0, width: 2, marginLeft: -1, backgroundColor: "#FFFFFF" },
  caption: { margin: 0, fontSize: 12, color: "#62625C" },
})
