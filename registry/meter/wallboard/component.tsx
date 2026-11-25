import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** A capsule track with an orange gradient fill and white threshold notches. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.hero)}>
        <p {...stylex.props(styles.big)}>{Math.round(pct)}%</p>
        <p {...stylex.props(styles.label)}>{label}</p>
      </div>
      <p {...stylex.props(styles.reading)}>{reading}</p>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={reading}
        {...stylex.props(styles.track)}
      >
        <span {...stylex.props(styles.bar, styles.width(`${pct}%`))} />
        {marks.map((m) => (
          <span key={m} aria-hidden {...stylex.props(styles.mark, styles.left(`${Math.min(100, (m / max) * 100)}%`))} />
        ))}
      </div>
      {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
    </div>
  )
}

const styles = stylex.create({
  root: {
    display: "grid",
    gap: 10,
    minWidth: 0,
    color: "#1B1A1D",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  hero: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  big: {
    margin: 0,
    fontSize: { default: 56, [PHONE]: 48 },
    fontWeight: 300,
    letterSpacing: "-0.045em",
    lineHeight: 0.95,
    fontVariantNumeric: "tabular-nums",
  },
  label: { margin: 0, fontSize: 14, color: "#1B1A1D" },
  reading: { margin: 0, fontSize: 13, color: "#6B6B70", fontVariantNumeric: "tabular-nums" },
  track: { position: "relative", height: 10, borderRadius: 999, backgroundColor: "#E8E8EA", overflow: "hidden" },
  bar: {
    position: "absolute",
    insetBlock: 0,
    left: 0,
    borderRadius: 999,
    backgroundImage: "linear-gradient(90deg, #E85200, #FF6A00)",
    transitionProperty: "width",
    transitionDuration: "220ms",
  },
  width: (w: string) => ({ width: w }),
  mark: { position: "absolute", insetBlock: 0, width: 2, backgroundColor: "#FFFFFF" },
  left: (l: string) => ({ left: l }),
  caption: { margin: 0, fontSize: 12, color: "#6B6B70" },
})
