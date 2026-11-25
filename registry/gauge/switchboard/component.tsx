import { useId } from "react"
import * as stylex from "@stylexjs/stylex"

import type { GaugeProps } from "../_contract"

const TICKS = 41
const START = 210
const SWEEP = 240

export function Gauge({ title, subtitle, value, max, display, unit, goodAbove, caption }: GaugeProps) {
  const id = useId()
  const c = 50
  const pt = (deg: number, r: number) => {
    const a = (deg * Math.PI) / 180
    return { x: Math.round((c + r * Math.cos(a)) * 100) / 100, y: Math.round((c - r * Math.sin(a)) * 100) / 100 }
  }
  const frac = (v: number) => Math.min(1, Math.max(0, v / (max || 1)))
  const angle = (v: number) => START - frac(v) * SWEEP
  const lit = Math.round(frac(value) * (TICKS - 1))
  const below = goodAbove !== undefined && value < goodAbove
  const needle = pt(angle(value), 36)
  const g0 = goodAbove !== undefined ? pt(angle(goodAbove), 30) : null
  const g1 = goodAbove !== undefined ? pt(angle(goodAbove), 47) : null
  const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1))

  return (
    <section aria-labelledby={id} {...stylex.props(styles.tile)}>
      <header {...stylex.props(styles.head)}>
        <h2 id={id} {...stylex.props(styles.title)}>
          {title}
        </h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <span {...stylex.props(styles.dial)}>
        <svg
          viewBox="0 0 100 92"
          role="img"
          aria-label={`${display}${unit ? ` ${unit}` : ""} of ${fmt(max)}${goodAbove !== undefined ? `, good above ${fmt(goodAbove)}` : ""}`}
          {...stylex.props(styles.svg)}
        >
          {Array.from({ length: TICKS }, (_, i) => {
            const deg = START - (i / (TICKS - 1)) * SWEEP
            const major = i % 10 === 0
            const a = pt(deg, major ? 37 : 39)
            const b = pt(deg, 44)
            return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} {...stylex.props(styles.tick, i <= lit && (below ? styles.litBad : styles.lit))} />
          })}
          {g0 && g1 ? <line x1={g0.x} y1={g0.y} x2={g1.x} y2={g1.y} {...stylex.props(styles.goal)} /> : null}
          <circle cx={needle.x} cy={needle.y} r="2.2" {...stylex.props(below ? styles.dotBad : styles.dot)} />
          <text x="50" y="52" textAnchor="middle" {...stylex.props(styles.value)}>
            {display}
          </text>
          {unit ? (
            <text x="50" y="63" textAnchor="middle" {...stylex.props(styles.unit)}>
              {unit}
            </text>
          ) : null}
          <text x={pt(START, 40).x + 2} y="88" textAnchor="middle" {...stylex.props(styles.scale)}>
            0
          </text>
          <text x={pt(START - SWEEP, 40).x - 2} y="88" textAnchor="middle" {...stylex.props(styles.scale)}>
            {fmt(max)}
          </text>
        </svg>
      </span>
      {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
    </section>
  )
}

const styles = stylex.create({
  tile: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
    minWidth: 0,
    paddingBlock: 18,
    paddingInline: 16,
    textAlign: "center",
    borderRadius: 16,
    backgroundColor: "#3A4440",
    backgroundImage: "linear-gradient(180deg, #4E5A52, #3A4440 70%)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderTopColor: "rgba(255,255,255,0.1)",
    color: "#F2F4F3",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 14, fontWeight: 400 },
  subtitle: { margin: 0, fontSize: 12, color: "#C3CDC9" },
  dial: { display: "grid", placeItems: "center", width: "100%", maxWidth: 200 },
  svg: { display: "block", width: "100%", height: "auto", overflow: "visible" },
  tick: { stroke: "rgba(255,255,255,0.14)", strokeWidth: 1.4, strokeLinecap: "round", transitionProperty: "stroke", transitionDuration: "300ms" },
  lit: { stroke: "#3DDC68" },
  litBad: { stroke: "#E65753" },
  goal: { stroke: "#F2F4F3", strokeWidth: 1.6, strokeLinecap: "round" },
  dot: { fill: "#3DDC68" },
  dotBad: { fill: "#E65753" },
  value: { fill: "#F2F4F3", fontSize: 21, fontWeight: 300, fontFamily: "inherit", letterSpacing: "-0.04em" },
  unit: { fill: "#F2F4F3", fontSize: 7, fontFamily: "inherit", opacity: 0.8 },
  scale: { fill: "#F2F4F3", fontSize: 6, fontFamily: "inherit", opacity: 0.6 },
  caption: { margin: 0, fontSize: 12, color: "#F2F4F3" },
})
