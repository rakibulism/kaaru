import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

/** A target bar: an acid-lime fill over a hatched remainder, with amber ticks at thresholds. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = (v: number) => Math.max(0, Math.min(100, (v / (max || 1)) * 100))
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.top)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.reading)}>{reading}</span>
      </div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(styles.track)}>
        <span {...stylex.props(styles.fill, styles.w(pct(value)))} />
        {marks.map((m) => (
          <span key={m} aria-hidden {...stylex.props(styles.mark, styles.left(pct(m)))} />
        ))}
      </div>
      {caption ? <span {...stylex.props(styles.caption)}>{caption}</span> : null}
    </div>
  )
}

const styles = stylex.create({
  root: { display: "grid", gap: 6, minWidth: 0, padding: 16, borderRadius: 20, backgroundColor: "#222222", color: "#ffffff", fontFamily: "inherit" },
  top: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap", fontSize: 14 },
  label: { fontWeight: 500 },
  reading: { color: "#9e9e9e", fontVariantNumeric: "tabular-nums" },
  track: {
    position: "relative",
    height: 14,
    borderRadius: 999,
    backgroundImage: "repeating-linear-gradient(-45deg, #3d3e36 0 5px, transparent 5px 10px)",
  },
  fill: { position: "absolute", insetBlock: 0, left: 0, borderRadius: 999, backgroundColor: "#d7ff00", transitionProperty: "width", transitionDuration: "300ms" },
  w: (pct: number) => ({ width: `${pct}%` }),
  mark: { position: "absolute", top: -3, bottom: -3, width: 2, marginLeft: -1, borderRadius: 1, backgroundColor: "#ffc247" },
  left: (pct: number) => ({ left: `${pct}%` }),
  caption: { fontSize: 12, color: "#9e9e9e" },
})
