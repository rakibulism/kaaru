import * as stylex from "@stylexjs/stylex"

import type { GaugeProps } from "../_contract"

const TICKS = 48

/** A ticked half gauge on frosted glass: lit ticks in orange up to the score, the "good" line in ink, the score under it. */
export function Gauge({ title, subtitle, value, max, display, unit, goodAbove, caption }: GaugeProps) {
  const lit = Math.round((Math.max(0, Math.min(value, max)) / (max || 1)) * TICKS)
  const goodTick = goodAbove !== undefined ? Math.round((goodAbove / (max || 1)) * TICKS) : -1
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.wrap)} role="meter" aria-label={title} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={`${display}${unit ? ` ${unit}` : ""}`}>
        <svg viewBox="0 0 220 120" aria-hidden {...stylex.props(styles.gauge)}>
          {Array.from({ length: TICKS + 1 }, (_, i) => {
            const a = Math.PI - (Math.PI * i) / TICKS
            const r1 = 92
            const r2 = i === goodTick ? 112 : i % 6 === 0 ? 106 : 102
            const on = i <= lit
            return (
              <line
                key={i}
                x1={110 + r1 * Math.cos(a)}
                y1={112 - r1 * Math.sin(a)}
                x2={110 + r2 * Math.cos(a)}
                y2={112 - r2 * Math.sin(a)}
                stroke={i === goodTick ? "#1F201D" : on ? "#FF6A13" : "#9D9A98"}
                strokeWidth={2}
                strokeLinecap="round"
                opacity={on || i === goodTick ? 1 : 0.45}
              />
            )
          })}
        </svg>
        <div {...stylex.props(styles.text)}>
          <span {...stylex.props(styles.value)}>
            {display}
            <span {...stylex.props(styles.of)}>{unit ?? `/${max}`}</span>
          </span>
          {caption ? <span {...stylex.props(styles.muted)}>{caption}</span> : null}
        </div>
      </div>
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 22,
    borderRadius: 20,
    backgroundColor: "#F2EEE7",
    backgroundImage:
      "radial-gradient(120% 60% at 0% 0%, rgba(255,255,255,.45) 0%, rgba(255,255,255,0) 60%), linear-gradient(140deg, rgba(255,255,255,.58) 0%, rgba(255,255,255,.38) 100%)",
    backdropFilter: "blur(22px) saturate(1.7)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.9)",
    color: "#1F201D",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#585652" },
  wrap: { position: "relative", maxWidth: 320, width: "100%", marginInline: "auto" },
  gauge: { display: "block", width: "100%", height: "auto" },
  text: { position: "absolute", left: 0, right: 0, bottom: 0, display: "grid", justifyItems: "center", gap: 2, textAlign: "center" },
  value: { fontSize: 34, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.05, fontVariantNumeric: "tabular-nums" },
  of: { marginLeft: 4, fontSize: 14, fontWeight: 300, color: "#6E6B64", letterSpacing: 0 },
  muted: { fontSize: 12, color: "#585652" },
})
