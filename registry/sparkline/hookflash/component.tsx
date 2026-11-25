import * as stylex from "@stylexjs/stylex"

import type { SparklineProps } from "../_contract"

const W = 96
const H = 28

/**
 * A plain ink trend line (1.75px, round joins) with the label above and the latest value beside
 * it. The last point gets a flame knob. Stretches to its container; the stroke stays the same weight.
 */
export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const x = (i: number) => (values.length > 1 ? (i / (values.length - 1)) * (W - 4) + 2 : W / 2)
  const y = (v: number) => H - 3 - ((v - min) / span) * (H - 6)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(2)} ${y(v).toFixed(2)}`).join(" ")
  const up = values.length > 1 && values[values.length - 1] >= values[0]
  const good = up === upIsGood
  const last = values[values.length - 1]
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.text)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.current)}>
          {current}
          <span {...stylex.props(styles.sr)}>{`, trending ${up ? "up" : "down"}, ${good ? "better" : "worse"}`}</span>
        </span>
      </div>
      <div {...stylex.props(styles.plot)}>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden {...stylex.props(styles.svg)}>
          <path d={d} fill="none" stroke="#1E1214" strokeWidth={1.75} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {values.length ? <span aria-hidden {...stylex.props(styles.knob, styles.at(y(last) / H))} /> : null}
      </div>
    </div>
  )
}

const styles = stylex.create({
  root: { display: "flex", alignItems: "center", gap: 14, minWidth: 0, width: "100%", color: "#1E1214", fontFamily: "inherit" },
  text: { display: "grid", gap: 2, flexShrink: 0 },
  label: { fontSize: 13, color: "#5E4A4C", whiteSpace: "nowrap" },
  current: { position: "relative", fontSize: 22, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  plot: { position: "relative", flexGrow: 1, minWidth: 48, height: H },
  svg: { display: "block", width: "100%", height: "100%", overflow: "visible" },
  knob: {
    position: "absolute",
    right: -5,
    width: 10,
    height: 10,
    boxSizing: "border-box",
    borderRadius: 999,
    borderWidth: 1.5,
    borderStyle: "solid",
    borderColor: "#1E1214",
    backgroundColor: "#FF7A3D",
    transform: "translateY(-50%)",
  },
  at: (f: number) => ({ top: `${(f * 100).toFixed(1)}%` }),
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
