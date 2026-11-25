import * as stylex from "@stylexjs/stylex"

import type { GaugeProps } from "../_contract"

/** A half dial: a hatched outer ring, a charcoal track, a lime arc with a white marker and an amber goal tick. */
export function Gauge({ title, subtitle, value, max, display, unit, goodAbove, caption }: GaugeProps) {
  const pct = Math.max(0, Math.min(100, (value / (max || 1)) * 100))
  const goal = goodAbove !== undefined ? Math.max(0, Math.min(100, (goodAbove / (max || 1)) * 100)) : null
  const cx = 60
  const cy = 60
  const r2 = (n: number) => Math.round(n * 100) / 100
  const at = (v: number, r: number) => {
    const a = Math.PI * (1 - v / 100)
    return { x: r2(cx + r * Math.cos(a)), y: r2(cy - r * Math.sin(a)) }
  }
  const arc = (r: number, to: number) => {
    const e = at(to, r)
    return `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${e.x} ${e.y}`
  }
  const hatch = Array.from({ length: 61 }, (_, i) => ({ o: at((i / 60) * 100, 50), p: at((i / 60) * 100, 56) }))
  const tip = at(pct, 40)

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.dial)}>
        <svg viewBox="0 0 120 66" width="100%" role="img" aria-label={`${display}${unit ? ` ${unit}` : ""} of ${max}`} {...stylex.props(styles.svg)}>
          {hatch.map((h, i) => (
            <line key={i} x1={h.o.x} y1={h.o.y} x2={h.p.x} y2={h.p.y} stroke="rgba(255,255,255,0.22)" strokeWidth={0.8} />
          ))}
          <path d={arc(40, 100)} fill="none" stroke="#333333" strokeWidth={6} strokeLinecap="round" />
          <path d={arc(40, Math.max(0.5, pct))} fill="none" stroke="#d7ff00" strokeWidth={6} strokeLinecap="round" />
          {goal !== null ? (
            <line x1={at(goal, 35).x} y1={at(goal, 35).y} x2={at(goal, 45).x} y2={at(goal, 45).y} stroke="#ffc247" strokeWidth={1.5} />
          ) : null}
          <circle cx={tip.x} cy={tip.y} r={3.2} fill="#ffffff" stroke="#222222" strokeWidth={1.5} />
        </svg>
        <span {...stylex.props(styles.big)}>
          {display}
          {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
        </span>
      </div>
      {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
    </section>
  )
}

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    padding: 24,
    backgroundColor: "#222222",
    backgroundImage: "radial-gradient(90% 70% at 0% 100%, rgba(215,255,0,0.07), transparent 70%)",
    borderRadius: 28,
    color: "#ffffff",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 14, color: "#9e9e9e" },
  dial: { position: "relative", width: "100%", maxWidth: 220, alignSelf: "center", paddingBottom: 6 },
  svg: { display: "block", overflow: "visible" },
  big: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: -2,
    display: "flex",
    justifyContent: "center",
    alignItems: "baseline",
    gap: 4,
    fontSize: 28,
    fontWeight: 700,
    letterSpacing: "-0.03em",
    fontVariantNumeric: "tabular-nums",
  },
  unit: { fontSize: 13, fontWeight: 500, letterSpacing: 0, color: "#9e9e9e" },
  caption: { margin: 0, fontSize: 13, color: "#9e9e9e", textAlign: "center" },
})
