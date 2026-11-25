import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

const TICKS = 48

/** Usage against a limit as a ruler of hairline ticks: ink up to the value, coral marks at thresholds. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = Math.max(0, Math.min(100, (value / (max || 1)) * 100))
  const filled = Math.round((pct / 100) * TICKS)
  const markAt = marks.map((m) => Math.min(TICKS - 1, Math.round((Math.max(0, m) / (max || 1)) * TICKS)))
  return (
    <div {...stylex.props(s.root)}>
      <div {...stylex.props(s.top)}>
        <span {...stylex.props(s.label)}>{label}</span>
        <span {...stylex.props(s.reading)}>{reading}</span>
      </div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(s.ruler)}>
        {Array.from({ length: TICKS }, (_, i) => (
          <span key={i} aria-hidden {...stylex.props(s.tick, i < filled && s.on, markAt.includes(i) && s.mark)} />
        ))}
      </div>
      {caption ? <p {...stylex.props(s.caption)}>{caption}</p> : null}
    </div>
  )
}

const s = stylex.create({
  root: { display: "grid", gap: 10, minWidth: 0, color: "#0E1515", fontFamily: "inherit", fontSize: 14, lineHeight: 1.45 },
  top: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  label: { fontSize: 14, fontWeight: 500 },
  reading: { fontSize: 14, fontVariantNumeric: "tabular-nums", color: "#0E1515" },
  ruler: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", height: 16, gap: 1, minWidth: 0 },
  tick: { width: 2, height: 10, borderRadius: 1, backgroundColor: "#D5DDDD", flexShrink: 1, minWidth: 1 },
  on: { backgroundColor: "#0E1515" },
  mark: { height: 16, width: 3, backgroundColor: "#F04452" },
  caption: { margin: 0, fontSize: 13, color: "#556265" },
})
