import * as stylex from "@stylexjs/stylex"

import type { GaugeProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const R = 15.915 // circumference = 100

/** One score as a thick round-capped ring on a gray disc, with a white notch where "good" starts. */
export function Gauge({ title, subtitle, value, max, display, unit, goodAbove, caption }: GaugeProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  const good = goodAbove === undefined ? null : value >= goodAbove
  const markAngle = goodAbove === undefined ? null : ((goodAbove / max) * 360 - 90) * (Math.PI / 180)
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span aria-hidden {...stylex.props(styles.square)} />
          {title}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.body)}>
        <div {...stylex.props(styles.ring)}>
          <svg
            width={148}
            height={148}
            viewBox="0 0 42 42"
            role="meter"
            aria-label={title}
            aria-valuemin={0}
            aria-valuemax={max}
            aria-valuenow={value}
            aria-valuetext={`${display}${unit ? ` ${unit}` : ""}`}
          >
            <circle cx="21" cy="21" r={R} fill="none" stroke="#E8E8EA" strokeWidth={4.2} />
            <circle
              cx="21"
              cy="21"
              r={R}
              fill="none"
              stroke="#FF6A00"
              strokeWidth={4.2}
              strokeLinecap="round"
              strokeDasharray={`${Math.max(0.5, pct)} ${100 - Math.max(0.5, pct)}`}
              strokeDashoffset={25}
            />
            {markAngle !== null ? (
              <line
                x1={21 + (R - 2.6) * Math.cos(markAngle)}
                y1={21 + (R - 2.6) * Math.sin(markAngle)}
                x2={21 + (R + 2.6) * Math.cos(markAngle)}
                y2={21 + (R + 2.6) * Math.sin(markAngle)}
                stroke="#F2F2F3"
                strokeWidth={0.9}
              />
            ) : null}
            <text x="21" y={unit ? 21.6 : 23} textAnchor="middle" {...stylex.props(styles.center)}>
              {display}
            </text>
            {unit ? (
              <text x="21" y="26.4" textAnchor="middle" {...stylex.props(styles.centerSub)}>
                {unit}
              </text>
            ) : null}
          </svg>
        </div>
        <div {...stylex.props(styles.side)}>
          {good !== null ? (
            <span {...stylex.props(styles.badge, good ? styles.ok : styles.watch)}>
              <span aria-hidden {...stylex.props(styles.dot, !good && styles.ringDot)} />
              {good ? "On target" : "Below target"}
            </span>
          ) : null}
          {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
        </div>
      </div>
    </section>
  )
}

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    color: "#1B1A1D",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, display: "flex", alignItems: "center", gap: 10, fontSize: 16, fontWeight: 400, letterSpacing: "-0.01em" },
  square: { width: 16, height: 16, flexShrink: 0, borderRadius: 5, backgroundColor: "#FF6A00" },
  lede: { margin: 0, fontSize: 13, color: "#6B6B70", paddingLeft: 26 },
  body: { display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" },
  ring: { flexShrink: 0, padding: 6, borderRadius: 999, backgroundColor: "#F2F2F3" },
  center: { fontSize: 8, fontWeight: 300, fontFamily: "inherit", fill: "#1B1A1D", letterSpacing: "-0.03em" },
  centerSub: { fontSize: 2.8, fontFamily: "inherit", fill: "#6B6B70" },
  side: { display: "grid", gap: 10, justifyItems: "start", flexGrow: 1, flexBasis: 140, minWidth: 0 },
  badge: { display: "inline-flex", alignItems: "center", gap: 6, height: 24, paddingInline: 10, borderRadius: 999, fontSize: 12, fontWeight: 500, whiteSpace: "nowrap" },
  ok: { color: "#276B4D", backgroundColor: "#E6F2EC" },
  watch: { color: "#8A5A00", backgroundColor: "#FBF0DA" },
  dot: { width: 8, height: 8, flexShrink: 0, borderRadius: 999, backgroundColor: "currentColor" },
  ringDot: { backgroundColor: "transparent", borderWidth: 2, borderStyle: "solid", borderColor: "currentColor" },
  caption: { margin: 0, fontSize: 13, color: "#6B6B70" },
})
