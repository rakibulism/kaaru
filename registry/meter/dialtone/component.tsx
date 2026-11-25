import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

/** "8,420 of 12,000 min" → ink "8,420" + soft "of 12,000 min", as the source writes spend against a cap. */
function splitReading(reading: string) {
  const i = reading.indexOf(" of ")
  return i === -1 ? { lead: reading, rest: "" } : { lead: reading.slice(0, i), rest: reading.slice(i + 1) }
}

/** Name and reading on one line, a 6px ink track that turns coral past 80%, and a light note under it. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = Math.min(100, Math.max(0, (value / (max || 1)) * 100))
  const near = pct >= 80
  const { lead, rest } = splitReading(reading)
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.top)}>
        <span {...stylex.props(styles.name)}>{label}</span>
        <span {...stylex.props(styles.nums)}>
          {lead} {rest ? <span {...stylex.props(styles.of)}>{rest}</span> : null}
        </span>
      </div>
      <div {...stylex.props(styles.wrap)}>
        <div
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-valuetext={reading}
          {...stylex.props(styles.track)}
        >
          <div {...stylex.props(styles.fill, near && styles.fillWarn)} style={{ width: `${pct}%` }} />
        </div>
        {marks.map((m) => (
          <span
            key={m}
            aria-hidden="true"
            {...stylex.props(styles.mark)}
            style={{ left: `${Math.min(100, Math.max(0, (m / (max || 1)) * 100))}%` }}
          />
        ))}
      </div>
      {caption ? <p {...stylex.props(styles.note)}>{caption}</p> : null}
    </div>
  )
}

const styles = stylex.create({
  root: {
    display: "grid",
    gap: 8,
    padding: 20,
    borderRadius: 24,
    backgroundColor: "#f9f9f9",
    color: "#0f1114",
    fontFamily: "inherit",
    minWidth: 0,
  },
  top: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", columnGap: 8, rowGap: 2 },
  name: { fontSize: 15, color: "#0f1114" },
  nums: { fontSize: 15, color: "#0f1114", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  of: { fontSize: 13, fontWeight: 300, color: "#5d6168" },
  wrap: { position: "relative", paddingBlock: 3 },
  track: { height: 6, borderRadius: 999, backgroundColor: "#eef0f1", overflow: "hidden" },
  fill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: "#0f1114",
    transitionProperty: "width, background-color",
    transitionDuration: "320ms",
  },
  fillWarn: { backgroundColor: "#f26a4f" },
  mark: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 2,
    marginLeft: -1,
    borderRadius: 1,
    backgroundColor: "#0f1114",
    opacity: 0.55,
  },
  note: { margin: 0, fontSize: 13, fontWeight: 300, lineHeight: 1.4, color: "#5d6168" },
})
