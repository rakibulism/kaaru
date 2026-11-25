import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

/** A gray rounded tile with a thick ink meter, white tick lines cut through it, and the tick percentages below. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const p = (v: number) => Math.max(0, Math.min(1, v / (max || 1)))
  return (
    <div {...stylex.props(styles.block)}>
      <div {...stylex.props(styles.head)}>
        <span>{label}</span>
        <strong {...stylex.props(styles.strong)}>{reading}</strong>
      </div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(styles.meter)}>
        <span {...stylex.props(styles.used, styles.w(p(value)))} />
        {marks.map((m) => (
          <span key={m} aria-hidden {...stylex.props(styles.mark, styles.at(p(m)))} />
        ))}
      </div>
      {marks.length ? (
        <div aria-hidden {...stylex.props(styles.marks)}>
          {marks.map((m) => (
            <span key={m} {...stylex.props(styles.markLabel, styles.at(p(m)))}>
              {Math.round(p(m) * 100)}%
            </span>
          ))}
          <span {...stylex.props(styles.markLabel, styles.end)}>100%</span>
        </div>
      ) : null}
      {caption ? <p {...stylex.props(styles.note)}>{caption}</p> : null}
    </div>
  )
}

const styles = stylex.create({
  block: {
    boxSizing: "border-box",
    width: "100%",
    display: "grid",
    gap: 8,
    minWidth: 0,
    padding: 18,
    borderRadius: 24,
    backgroundColor: "#F6F6F6",
    color: "#161616",
    fontFamily: "inherit",
  },
  head: { display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", fontSize: 13, color: "#545454" },
  strong: { color: "#161616", fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  meter: { position: "relative", height: 12, borderRadius: 999, backgroundColor: "#EBEBEB", overflow: "hidden" },
  used: { position: "absolute", insetBlock: 0, left: 0, backgroundColor: "#161616", borderRadius: 999, transitionProperty: "width", transitionDuration: "300ms" },
  mark: { position: "absolute", top: 0, bottom: 0, zIndex: 2, width: 2, marginLeft: -1, backgroundColor: "#F6F6F6" },
  marks: { position: "relative", height: 14 },
  markLabel: { position: "absolute", transform: "translateX(-50%)", fontSize: 11, color: "#545454" },
  end: { right: 0, transform: "none" },
  at: (p: number) => ({ left: `${p * 100}%` }),
  w: (p: number) => ({ width: `${p * 100}%` }),
  note: { margin: 0, fontSize: 12, color: "#545454" },
})
