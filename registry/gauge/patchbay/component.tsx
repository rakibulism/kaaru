import * as stylex from "@stylexjs/stylex"

import type { GaugeProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * A dashed hairline arc from seven o'clock round to five, solid up to the score with a dot at the tip,
 * on a frosted glass card. A short tick marks where "good" starts.
 */
export function Gauge({ title, subtitle, value, max, display, unit, goodAbove, caption }: GaugeProps) {
  const share = Math.max(0, Math.min(1, value / max))
  const R = 70
  const C = 84
  const start = Math.PI * 0.75
  const sweep = Math.PI * 1.5
  const pt = (f: number, r = R) => [C + r * Math.cos(start + sweep * f), C + r * Math.sin(start + sweep * f)] as const
  const [x0, y0] = pt(0)
  const [x1, y1] = pt(1)
  const [xs, ys] = pt(share)
  const good = goodAbove !== undefined ? Math.max(0, Math.min(1, goodAbove / max)) : null
  const cut = title.indexOf(" ")
  const first = cut < 0 ? title : title.slice(0, cut)
  const rest = cut < 0 ? "" : title.slice(cut + 1)
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span>{first}</span>
          {rest ? <span {...stylex.props(styles.muted)}> {rest}</span> : null}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.dial)}>
        <svg width={168} height={152} viewBox="0 0 168 152" role="img" aria-label={`${display}${unit ? ` ${unit}` : ""} of ${max}`} {...stylex.props(styles.svg)}>
          <path d={`M${x0} ${y0} A${R} ${R} 0 1 1 ${x1} ${y1}`} fill="none" stroke="#141316" strokeWidth={1.5} strokeDasharray="2 5" strokeLinecap="round" opacity={0.7} />
          {share > 0 ? (
            <path d={`M${x0} ${y0} A${R} ${R} 0 ${share * sweep > Math.PI ? 1 : 0} 1 ${xs} ${ys}`} fill="none" stroke="#141316" strokeWidth={1.5} />
          ) : null}
          {good !== null ? (
            <line x1={pt(good, R - 7)[0]} y1={pt(good, R - 7)[1]} x2={pt(good, R + 7)[0]} y2={pt(good, R + 7)[1]} stroke="#F24C92" strokeWidth={1.5} strokeLinecap="round" />
          ) : null}
          <circle cx={xs} cy={ys} r={6} fill="#141316" />
          <text x={C} y={C + 10} textAnchor="middle" {...stylex.props(styles.value)}>
            {display}
          </text>
          {unit ? (
            <text x={C} y={C + 32} textAnchor="middle" {...stylex.props(styles.unit)}>
              {unit}
            </text>
          ) : null}
        </svg>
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
    boxSizing: "border-box",
    padding: { default: 24, [PHONE]: 20 },
    borderRadius: 22,
    overflow: "hidden",
    color: "#141316",
    fontFamily: "inherit",
    backgroundColor: "rgba(255,255,255,.62)",
    backdropFilter: "blur(24px) saturate(140%)",
    WebkitBackdropFilter: "blur(24px) saturate(140%)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.9)",
  },
  head: { display: "grid", gap: 6 },
  title: { margin: 0, display: "grid", fontSize: { default: 22, [PHONE]: 21 }, fontWeight: 400, lineHeight: 1.08, letterSpacing: "-0.01em" },
  muted: { color: "#66626C" },
  lede: { margin: 0, fontSize: 13, color: "#66626C", lineHeight: 1.4 },
  dial: { display: "flex", justifyContent: "center" },
  svg: { display: "block", maxWidth: "100%", height: "auto", overflow: "visible" },
  value: { fill: "#141316", fontSize: 40, fontWeight: 300, letterSpacing: "-0.03em", fontFamily: "inherit", fontVariantNumeric: "tabular-nums" },
  unit: { fill: "#66626C", fontSize: 13, fontFamily: "inherit" },
  caption: { margin: 0, fontSize: 13, color: "#66626C", textAlign: "center" },
})
