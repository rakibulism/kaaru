import * as stylex from "@stylexjs/stylex"

import type { SparklineProps } from "../_contract"

const W = 96
const H = 28

export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const pts = values.length > 1 ? values : [values[0] ?? 0, values[0] ?? 0]
  const min = Math.min(...pts)
  const max = Math.max(...pts)
  const span = max - min || 1
  const x = (i: number) => (i / (pts.length - 1)) * W
  const y = (v: number) => H - 3 - ((v - min) / span) * (H - 6)
  const d = pts.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(pts[i]).toFixed(1)}`).join(" ")
  const last = pts.length - 1
  const up = pts[last] >= pts[0]
  const good = up === upIsGood

  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.text)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.current)}>{current}</span>
      </div>
      <div {...stylex.props(styles.plot)} aria-hidden>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" {...stylex.props(styles.svg)}>
          <path d={d} vectorEffect="non-scaling-stroke" {...stylex.props(styles.line)} />
        </svg>
        <span {...stylex.props(styles.dot, good ? styles.dotGood : styles.dotBad, styles.at(`${(x(last) / W) * 100}%`, `${(y(pts[last]) / H) * 100}%`))} />
      </div>
    </div>
  )
}

const styles = stylex.create({
  root: { display: "flex", alignItems: "center", gap: 14, minWidth: 0, width: "100%", color: "#111111", fontFamily: "inherit" },
  text: { display: "grid", gap: 1, flexShrink: 0 },
  label: { fontSize: 12, color: "#696969", whiteSpace: "nowrap" },
  current: { fontSize: 20, fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  plot: { position: "relative", flexGrow: 1, minWidth: 48, height: H },
  svg: { display: "block", width: "100%", height: "100%", overflow: "visible" },
  line: { fill: "none", stroke: "#A3A3A0", strokeWidth: 1.5, strokeLinejoin: "round", strokeLinecap: "round" },
  dot: { position: "absolute", width: 6, height: 6, marginLeft: -3, marginTop: -3, borderRadius: 999 },
  dotGood: { backgroundColor: "#111111" },
  dotBad: { backgroundColor: "#B42318" },
  at: (left: string, top: string) => ({ left, top }),
})
