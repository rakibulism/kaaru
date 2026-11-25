"use client"

import { useEffect, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { LiveItem, LiveNowProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const TABLET = "@media (min-width: 861px) and (max-width: 1180px)"
const TICKS = 12
const TONE_WORD: Record<NonNullable<LiveItem["tone"]>, string> = {
  positive: "On target",
  warning: "Watch",
  critical: "Over target",
  neutral: "Info",
}

export function LiveNow({ title, subtitle, items }: LiveNowProps) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 5000)
    return () => window.clearInterval(id)
  }, [])
  const now = tick % TICKS
  const [first, ...rest] = title.split(" ")
  return (
    <section {...stylex.props(styles.hero)}>
      <div {...stylex.props(styles.top)}>
        <div {...stylex.props(styles.titleWrap)}>
          <h2 {...stylex.props(styles.title)}>
            {first} {rest.length ? <span {...stylex.props(styles.soft)}>{rest.join(" ")}</span> : null}
          </h2>
          <p {...stylex.props(styles.kicker)}>
            <span aria-hidden {...stylex.props(styles.pulse)} />
            {subtitle}
          </p>
        </div>
        <ol aria-hidden {...stylex.props(styles.ticks)}>
          {Array.from({ length: TICKS }, (_, i) => (
            <li key={i} {...stylex.props(styles.tick, i < now && styles.tickPast, i === now && styles.tickOn)}>
              {String(i + 1).padStart(2, "0")}
            </li>
          ))}
        </ol>
      </div>
      <div {...stylex.props(styles.grid)}>
        <span aria-hidden {...stylex.props(styles.wire)} />
        {items.map((t) => (
          <div key={t.id} {...stylex.props(styles.glass)}>
            <p {...stylex.props(styles.label)}>{t.label}</p>
            <p {...stylex.props(styles.value)}>
              {t.value}
              {t.unit ? <span {...stylex.props(styles.unit)}>{t.unit}</span> : null}
            </p>
            <div {...stylex.props(styles.foot)}>
              {t.trend?.length ? <Trace values={t.trend} /> : <span />}
              {t.tone && t.tone !== "neutral" ? (
                <span {...stylex.props(styles.badge)}>
                  <span aria-hidden {...stylex.props(styles.dot, t.tone === "warning" && styles.ring, t.tone === "critical" && styles.square)} />
                  {TONE_WORD[t.tone]}
                </span>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/** The last few readings as a row of bars, lightest first. Decorative; the value says the number. */
function Trace({ values }: { values: number[] }) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  const w = values.length * 6 - 2
  return (
    <svg width={w} height={18} viewBox={`0 0 ${w} 18`} aria-hidden {...stylex.props(styles.trace)}>
      {values.map((v, i) => {
        const h = 4 + ((v - min) / (max - min || 1)) * 14
        return <rect key={i} x={i * 6} y={18 - h} width={4} height={h} rx={2} opacity={0.4 + (0.6 * (i + 1)) / values.length} />
      })}
    </svg>
  )
}

const blink = stylex.keyframes({
  "0%, 100%": { opacity: 1, transform: "scale(1)" },
  "50%": { opacity: 0.35, transform: "scale(.7)" },
})

const styles = stylex.create({
  hero: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 20,
    minWidth: 0,
    padding: { default: 24, [PHONE]: 18 },
    borderRadius: 22,
    overflow: "hidden",
    color: "#1B1A1D",
    backgroundColor: "#FF8A1F",
    backgroundImage:
      "radial-gradient(90% 80% at 100% 100%, #E85200 0%, rgba(232,82,0,0) 70%), linear-gradient(135deg, #FF8A1F 0%, #FF6A00 55%, #E85200 100%)",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  top: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap" },
  titleWrap: { display: "flex", flexDirection: "column-reverse", gap: 6 },
  kicker: { margin: 0, display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 500 },
  pulse: {
    width: 9,
    height: 9,
    borderRadius: 999,
    backgroundColor: "#1B1A1D",
    animationName: { default: blink, "@media (prefers-reduced-motion: reduce)": "none" },
    animationDuration: "2s",
    animationIterationCount: "infinite",
  },
  title: { margin: 0, fontSize: { default: 40, [PHONE]: 34 }, fontWeight: 400, letterSpacing: "-0.035em", lineHeight: 1 },
  soft: { opacity: 0.62, fontWeight: 300 },
  ticks: { display: { default: "flex", [PHONE]: "none" }, gap: 6, listStyle: "none", margin: 0, padding: 0, fontSize: 10, fontVariantNumeric: "tabular-nums" },
  tick: { opacity: 0.55, paddingTop: 4, borderTopWidth: 2, borderTopStyle: "solid", borderTopColor: "transparent" },
  tickPast: { opacity: 0.8 },
  tickOn: { opacity: 1, fontWeight: 600, borderTopColor: "#1B1A1D" },
  grid: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", [TABLET]: "repeat(4, minmax(0, 1fr))" },
    gap: 10,
  },
  wire: {
    display: { default: "block", [TABLET]: "none" },
    position: "absolute",
    left: "8%",
    right: "8%",
    top: "50%",
    borderTopWidth: 1,
    borderTopStyle: "dashed",
    borderTopColor: "rgba(255,255,255,.45)",
  },
  glass: {
    position: "relative",
    display: "grid",
    alignContent: "start",
    gap: 4,
    minWidth: 0,
    paddingBlock: 14,
    paddingInline: 16,
    borderRadius: 18,
    backgroundColor: "rgba(60,15,0,.42)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.22)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    color: "#FFFFFF",
  },
  label: { margin: 0, fontSize: 13 },
  value: {
    margin: 0,
    fontSize: { default: 38, [PHONE]: 32 },
    fontWeight: 300,
    letterSpacing: "-0.035em",
    lineHeight: 1.05,
    fontVariantNumeric: "tabular-nums",
  },
  unit: { fontSize: 15, fontWeight: 400, letterSpacing: 0, marginLeft: 4, opacity: 0.85 },
  foot: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6, flexWrap: "wrap", minHeight: 24 },
  trace: { display: "block", fill: "#FFFFFF" },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 24,
    paddingInline: 10,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#1B1A1D",
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  dot: { width: 8, height: 8, flexShrink: 0, borderRadius: 999, backgroundColor: "currentColor" },
  ring: { backgroundColor: "transparent", borderWidth: 2, borderStyle: "solid", borderColor: "currentColor" },
  square: { borderRadius: 2 },
})
