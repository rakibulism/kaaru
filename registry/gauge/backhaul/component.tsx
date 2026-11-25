import * as stylex from "@stylexjs/stylex"

import type { GaugeProps } from "../_contract"

const SIZE = 250
const SW = Math.round(SIZE * 0.09)
const R = SIZE / 2 - SW / 2 - 2
const C = SIZE / 2
const VH = SIZE / 2 + SW / 2 + 2
const GAP = 0.07

/** A thick half gauge split into round-capped bands with a gap between them, an ink marker at the value. */
export function Gauge({ title, subtitle, value, max, display, unit, goodAbove, caption }: GaugeProps) {
  const top = max || 1
  const ang = (v: number) => Math.PI * (1 - Math.max(0, Math.min(top, v)) / top)
  const pt = (a: number) => [C + R * Math.cos(a), C - R * Math.sin(a)] as const
  const arc = (from: number, to: number) => {
    const a0 = ang(from) - (from > 0 ? GAP / 2 : 0)
    const a1 = ang(to) + (to < top ? GAP / 2 : 0)
    const [x0, y0] = pt(a0)
    const [x1, y1] = pt(a1)
    return `M ${x0} ${y0} A ${R} ${R} 0 0 1 ${x1} ${y1}`
  }
  const bands: { from: number; to: number; tone: "average" | "good" }[] =
    goodAbove !== undefined && goodAbove > 0 && goodAbove < top
      ? [
          { from: 0, to: goodAbove, tone: "average" },
          { from: goodAbove, to: top, tone: "good" },
        ]
      : [{ from: 0, to: top, tone: "average" }]
  const good = goodAbove === undefined ? null : value >= goodAbove
  const [mx, my] = pt(ang(value))
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.wrap)}>
        <svg viewBox={`0 0 ${SIZE} ${VH}`} width="100%" role="img" aria-label={`${title}: ${display}${unit ? ` ${unit}` : ""} of ${max}`} {...stylex.props(styles.svg)}>
          {bands.map((b) => (
            <path key={b.tone} d={arc(b.from, b.to)} fill="none" strokeWidth={SW} strokeLinecap="round" stroke={b.tone === "good" ? "#5CD786" : "#E4E4E8"} />
          ))}
          <circle cx={mx} cy={my} r={SW / 2 + 3} fill="#FFFFFF" />
          <circle cx={mx} cy={my} r={SW / 2 - 3} fill="#0C0C0E" />
        </svg>
        <div aria-hidden {...stylex.props(styles.read)}>
          <span {...stylex.props(styles.big)}>{display}</span>
          <span {...stylex.props(styles.bigLabel)}>
            {unit ? `${unit}` : null}
            {unit && good !== null ? " · " : null}
            {good !== null ? <span {...stylex.props(!good && styles.off)}>{good ? "Good" : "Below target"}</span> : null}
          </span>
        </div>
      </div>
      {caption ? <p {...stylex.props(styles.foot)}>{caption}</p> : null}
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    width: "100%",
    minWidth: 0,
    padding: { default: 22, "@media (max-width: 860px)": 18 },
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E6E6EA",
    borderRadius: 22,
    color: "#0C0C0E",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, fontSize: 17, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.25 },
  lede: { margin: 0, fontSize: 13, color: "#66666C" },
  wrap: { position: "relative", width: SIZE, maxWidth: "100%", marginInline: "auto" },
  svg: { display: "block", overflow: "visible" },
  read: { position: "absolute", left: 0, right: 0, bottom: 0, display: "grid", justifyItems: "center", gap: 2, textAlign: "center" },
  big: { fontSize: 46, fontWeight: 300, letterSpacing: "-0.04em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  bigLabel: { fontSize: 12.5, color: "#66666C" },
  off: { color: "#C2255C", fontWeight: 600 },
  foot: { margin: 0, fontSize: 12, color: "#66666C" },
})
