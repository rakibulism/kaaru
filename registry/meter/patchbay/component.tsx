import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

/**
 * Usage as a runway: a solid hairline up to the value, a small red marker where it stops, then a dotted
 * line for what is left. Threshold marks are short ticks.
 */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = (v: number) => Math.max(0, Math.min(100, (v / max) * 100))
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.row)}>
        <span>{label}</span>
        <span {...stylex.props(styles.num)}>{reading}</span>
      </div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(styles.track)}>
        <span aria-hidden {...stylex.props(styles.rest)} />
        <span aria-hidden {...stylex.props(styles.bar, styles.width(`${pct(value)}%`))} />
        {marks.map((m) => (
          <span key={m} aria-hidden {...stylex.props(styles.mark, styles.at(`${pct(m)}%`))} />
        ))}
        <span aria-hidden {...stylex.props(styles.dot, styles.at(`${pct(value)}%`))} />
      </div>
      {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
    </div>
  )
}

const styles = stylex.create({
  root: { display: "grid", gap: 10, minWidth: 0, color: "#141316", fontFamily: "inherit" },
  row: { display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", fontSize: 13, color: "#66626C" },
  num: { fontVariantNumeric: "tabular-nums", color: "#141316" },
  track: { position: "relative", height: 10, minWidth: 40 },
  rest: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 4,
    height: 2,
    color: "#A7A3AD",
    backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1.2px)",
    backgroundSize: "6px 2px",
    backgroundRepeat: "repeat-x",
  },
  bar: { position: "absolute", left: 0, top: 4, height: 2, borderRadius: 999, backgroundColor: "#141316" },
  width: (w: string) => ({ width: w }),
  mark: { position: "absolute", top: 1, width: 1, height: 8, backgroundColor: "#A7A3AD" },
  at: (l: string) => ({ left: l }),
  dot: { position: "absolute", top: 2, width: 6, height: 6, marginLeft: -3, borderRadius: 999, backgroundColor: "#FC524C" },
  caption: { margin: 0, fontSize: 12, color: "#66626C" },
})
