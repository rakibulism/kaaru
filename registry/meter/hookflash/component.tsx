import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

/**
 * A 6px pill track with a solid burnt-ink fill; marks are 2px notches (white over the fill, ink
 * over the track). Label and reading sit above, the caption below in muted text.
 */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.row)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.reading)}>{reading}</span>
      </div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(styles.track)}>
        <span {...stylex.props(styles.bar, styles.w(pct))} />
        {marks.map((m) => {
          const at = max > 0 ? Math.max(0, Math.min(100, (m / max) * 100)) : 0
          return <span key={m} aria-hidden {...stylex.props(styles.mark, at <= pct ? styles.markOn : styles.markOff, styles.at(at))} />
        })}
      </div>
      {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
    </div>
  )
}

const styles = stylex.create({
  root: { display: "grid", gap: 8, minWidth: 0, width: "100%", color: "#1E1214", fontFamily: "inherit" },
  row: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, flexWrap: "wrap", fontSize: 13 },
  label: { color: "#5E4A4C" },
  reading: { fontWeight: 600, fontVariantNumeric: "tabular-nums" },
  track: { position: "relative", height: 6, borderRadius: 999, backgroundColor: "rgba(90,40,30,.1)", overflow: "hidden" },
  bar: { position: "absolute", insetBlock: 0, left: 0, borderRadius: 999, backgroundColor: "#1E1214" },
  w: (pct: number) => ({ width: `${pct}%` }),
  mark: { position: "absolute", insetBlock: 0, width: 2, marginLeft: -1 },
  markOn: { backgroundColor: "#FFFFFF" },
  markOff: { backgroundColor: "rgba(30,18,20,.45)" },
  at: (pct: number) => ({ left: `${pct}%` }),
  caption: { margin: 0, fontSize: 13, color: "#5E4A4C" },
})
