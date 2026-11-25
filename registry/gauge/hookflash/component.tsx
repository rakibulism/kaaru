import * as stylex from "@stylexjs/stylex"

import type { GaugeProps } from "../_contract"

/** The arc opens at the bottom: 240° from lower left, over the top, to lower right. */
const START = 150
const SWEEP = 240
const rad = (deg: number) => (deg * Math.PI) / 180

/**
 * A frosted glass card around a score dial: a hairline track inside a dotted outer ring, the
 * value as a solid ink arc ending in a flame knob with two dot eyes, and the "good" line ticked
 * on the arc. The number sits in the middle as real text, big and thin.
 */
export function Gauge({ title, subtitle, value, max, display, unit, goodAbove, caption }: GaugeProps) {
  const w = 200
  const cx = w / 2
  const cy = w / 2
  const r = 74
  const ring = r + 12
  const pct = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0
  const at = (p: number, radius = r) => {
    const a = rad(START + SWEEP * p)
    return { x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a) }
  }
  const arc = (p0: number, p1: number, radius: number) => {
    const a = at(p0, radius)
    const b = at(p1, radius)
    const large = SWEEP * (p1 - p0) > 180 ? 1 : 0
    return `M${a.x.toFixed(2)} ${a.y.toFixed(2)} A${radius} ${radius} 0 ${large} 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`
  }
  const knob = at(pct)
  const h = cy + r * Math.sin(rad(30)) + 36
  const lo = at(0)
  const hi = at(1)
  const good = goodAbove !== undefined && max > 0 ? Math.max(0, Math.min(1, goodAbove / max)) : null

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <div
        role="meter"
        aria-label={title}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={`${display}${unit ? ` ${unit}` : ""}`}
        {...stylex.props(styles.wrap)}
      >
        <svg viewBox={`0 0 ${w} ${h.toFixed(0)}`} aria-hidden {...stylex.props(styles.svg)}>
          <path d={arc(0, 1, ring)} fill="none" stroke="#1E1214" strokeOpacity={0.32} strokeWidth={1.6} strokeDasharray="0.1 5.2" strokeLinecap="round" />
          <path d={arc(0, 1, r)} fill="none" stroke="rgba(90,40,30,.1)" strokeWidth={2.5} />
          {pct > 0.002 ? <path d={arc(0, pct, r)} fill="none" stroke="#1E1214" strokeWidth={4} strokeLinecap="round" /> : null}
          {good !== null ? (
            <line x1={at(good, r - 7).x} y1={at(good, r - 7).y} x2={at(good, r + 7).x} y2={at(good, r + 7).y} stroke="#1E1214" strokeOpacity={0.45} strokeWidth={1.5} strokeLinecap="round" />
          ) : null}
          <circle cx={knob.x} cy={knob.y} r={10} fill="#FF7A3D" stroke="#1E1214" strokeWidth={1.6} />
          <circle cx={knob.x - 2.4} cy={knob.y - 1.6} r={1.3} fill="#1E1214" />
          <circle cx={knob.x + 2.4} cy={knob.y - 1.6} r={1.3} fill="#1E1214" />
          <text x={lo.x - 2} y={lo.y + 28} textAnchor="middle" fill="#5E4A4C" fontSize={12} fontFamily="inherit">
            0
          </text>
          <text x={hi.x + 2} y={hi.y + 28} textAnchor="middle" fill="#5E4A4C" fontSize={12} fontFamily="inherit">
            {max}
          </text>
        </svg>
        <div {...stylex.props(styles.center)}>
          <span {...stylex.props(styles.value)}>{display}</span>
          {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
        </div>
      </div>
      {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, "@media (max-width: 860px)": 18 },
    borderRadius: { default: 28, "@media (max-width: 860px)": 24 },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.6)",
    backgroundColor: "rgba(255,255,255,.5)",
    backdropFilter: "blur(28px) saturate(150%)",
    WebkitBackdropFilter: "blur(28px) saturate(150%)",
    color: "#1E1214",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3, minWidth: 0 },
  title: { margin: 0, fontSize: 19, fontWeight: 500, letterSpacing: "-0.005em", lineHeight: 1.25 },
  subtitle: { margin: 0, fontSize: 14, color: "#5E4A4C" },
  wrap: { position: "relative", width: "100%", maxWidth: 250, marginInline: "auto" },
  svg: { display: "block", width: "100%", height: "auto", overflow: "visible" },
  center: { position: "absolute", insetInline: 0, top: "30%", display: "grid", justifyItems: "center", gap: 2, textAlign: "center" },
  value: { fontSize: 38, fontWeight: 250, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  unit: { fontSize: 13, color: "#5E4A4C" },
  caption: { margin: 0, marginTop: -8, fontSize: 14, color: "#5E4A4C", textAlign: "center" },
})
