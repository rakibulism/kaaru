import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

/** A name and reading over a thin round ink bar on a gray track; threshold marks cut through it in the ground color. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = (v: number) => `${Math.max(0, Math.min(100, (v / max) * 100))}%`
  const near = marks.some((m) => value >= m)
  return (
    <div {...stylex.props(s.row)}>
      <div {...stylex.props(s.head)}>
        <span {...stylex.props(s.name)}>{label}</span>
        <span {...stylex.props(s.nums)}>{reading}</span>
      </div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(s.track)}>
        <span {...stylex.props(s.bar, near && s.barNear, s.w(pct(value)))} />
        {marks.map((m) => (
          <span key={m} aria-hidden {...stylex.props(s.mark, s.at(pct(m)))} />
        ))}
      </div>
      {caption ? <p {...stylex.props(s.sub)}>{caption}</p> : null}
    </div>
  )
}

const s = stylex.create({
  row: { display: "grid", gap: 6, minWidth: 0, padding: 16, borderRadius: 12, backgroundColor: "#E8E7EE", color: "#0B0B0F", fontFamily: "inherit", lineHeight: 1.45 },
  head: { display: "flex", justifyContent: "space-between", gap: 8, fontSize: 14 },
  name: { fontWeight: 500, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  nums: { fontVariantNumeric: "tabular-nums", color: "#5E5D63", whiteSpace: "nowrap" },
  track: { position: "relative", height: 6, borderRadius: 999, backgroundColor: "#DCDBE2", overflow: "hidden" },
  bar: { position: "absolute", insetBlock: 0, left: 0, borderRadius: 999, backgroundColor: "#0B0B0F", transitionProperty: "width", transitionDuration: "220ms" },
  barNear: { backgroundColor: "#7000FF" },
  w: (w: string) => ({ width: w }),
  mark: { position: "absolute", insetBlock: 0, width: 2, backgroundColor: "#E8E7EE" },
  at: (l: string) => ({ left: l }),
  sub: { margin: 0, fontSize: 12, color: "#5E5D63" },
})
