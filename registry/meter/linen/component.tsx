import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

/**
 * A white tile: name and reading on one line, a thin blue bar on a gray track, and each mark as a
 * dashed ink line that stands proud of the bar. Once the value passes a mark the fill turns deep blue, so
 * crossing the line is told by weight, not by red.
 */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = (v: number) => Math.max(0, Math.min(100, (v / (max || 1)) * 100))
  const past = marks.some((m) => value >= m)
  return (
    <div {...stylex.props(s.tile)}>
      <div {...stylex.props(s.head)}>
        <span {...stylex.props(s.name)}>{label}</span>
        <span {...stylex.props(s.reading, past && s.readingPast)}>{reading}</span>
      </div>
      <span
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={reading}
        {...stylex.props(s.track)}
      >
        <span {...stylex.props(s.fill, past && s.fillPast)} style={{ width: `${pct(value)}%` }} />
        {marks.map((m) => (
          <span key={m} aria-hidden {...stylex.props(s.mark)} style={{ insetInlineStart: `${pct(m)}%` }} />
        ))}
      </span>
      {caption ? <p {...stylex.props(s.caption)}>{caption}</p> : null}
    </div>
  )
}

const s = stylex.create({
  tile: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    width: "100%",
    boxSizing: "border-box",
    minWidth: 0,
    paddingBlock: 14,
    paddingInline: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.075)",
    backgroundColor: "#FFFFFF",
    color: "#2A3342",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", columnGap: 12, rowGap: 2 },
  name: { fontSize: 12.5, fontWeight: 500, color: "#5E6673", lineHeight: 1.3, minWidth: 0 },
  reading: { fontSize: 13, fontWeight: 400, color: "#2A3342", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  readingPast: { fontWeight: 600 },
  track: { position: "relative", display: "block", height: 6, marginBlock: 4, borderRadius: 999, backgroundColor: "#EFEFF1", minWidth: 60 },
  fill: {
    position: "absolute",
    insetBlock: 0,
    insetInlineStart: 0,
    borderRadius: 999,
    backgroundColor: "#3284F6",
    transitionProperty: "width",
    transitionDuration: "220ms",
    transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)",
  },
  fillPast: { backgroundColor: "#1D518D" },
  mark: { position: "absolute", top: -4, bottom: -4, width: 0, marginInlineStart: -1, borderInlineStartWidth: 2, borderInlineStartStyle: "dashed", borderInlineStartColor: "#2A3342" },
  caption: { margin: 0, fontSize: 12, color: "#6E7480", lineHeight: 1.4 },
})
