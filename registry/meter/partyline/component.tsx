import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

/** A raised dark tile: label and reading, a thin 6px meter that turns yellow past 80%, faint tick marks, and a note. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const p = (v: number) => Math.max(0, Math.min(1, v / (max || 1)))
  const pct = p(value)
  return (
    <div {...stylex.props(styles.block)}>
      <div {...stylex.props(styles.head)}>
        <span>{label}</span>
        <span {...stylex.props(styles.num)}>{reading}</span>
      </div>
      <div {...stylex.props(styles.rail)}>
        <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(styles.meter)}>
          <div {...stylex.props(styles.fill, pct >= 0.8 && styles.warn, styles.w(pct))} />
        </div>
        {marks.map((m) => (
          <span key={m} aria-hidden {...stylex.props(styles.mark, styles.at(p(m)))} />
        ))}
      </div>
      {caption ? <p {...stylex.props(styles.note)}>{caption}</p> : null}
    </div>
  )
}

const styles = stylex.create({
  block: {
    boxSizing: "border-box",
    width: "100%",
    display: "grid",
    gap: 10,
    minWidth: 0,
    padding: 16,
    borderRadius: 22,
    backgroundColor: "#1C1B1F",
    color: "#F5F4F2",
    fontFamily: "inherit",
  },
  head: { display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", fontSize: 13 },
  num: { fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  rail: { position: "relative" },
  meter: { height: 6, borderRadius: 999, backgroundColor: "#2A292D", overflow: "hidden" },
  fill: { height: "100%", backgroundColor: "#6ECC64", borderRadius: 999 },
  warn: { backgroundColor: "#F2C14E" },
  w: (p: number) => ({ width: `${p * 100}%` }),
  mark: { position: "absolute", top: -3, width: 1, height: 12, marginLeft: -0.5, backgroundColor: "#A6A3AB" },
  at: (p: number) => ({ left: `${p * 100}%` }),
  note: { margin: 0, fontSize: 12, color: "#A6A3AB", fontWeight: 300 },
})
