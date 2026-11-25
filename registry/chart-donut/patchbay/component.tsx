"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const whole = new Intl.NumberFormat("en-US")

/**
 * Shares as overlapping hairline spheres, each sized by its part, with faint meridians and a pink dot
 * where one sphere meets the next. Hover a sphere or a legend entry to bring it forward.
 */
export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const size = 140
  const total = segments.reduce((s, d) => s + d.value, 0) || 1
  const R = size * 0.34
  const radii = segments.map((d) => R * (0.32 + 0.68 * Math.sqrt(d.value / total)))
  const cy = size / 2
  const centers: number[] = []
  radii.forEach((r, i) => {
    centers.push(i === 0 ? r + 6 : centers[i - 1] + radii[i - 1] + r * 0.25)
  })
  const W = Math.ceil((centers[centers.length - 1] ?? 0) + (radii[radii.length - 1] ?? 0) + 6)
  const cut = title.indexOf(" ")
  const first = cut < 0 ? title : title.slice(0, cut)
  const rest = cut < 0 ? "" : title.slice(cut + 1)
  const label = segments.map((d) => `${d.label} ${whole.format(d.value)}`).join(", ")

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span>{first}</span>
          {rest ? <span {...stylex.props(styles.muted)}> {rest}</span> : null}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.summary)}>
        <svg width={W} height={size} viewBox={`0 0 ${W} ${size}`} role="img" aria-label={label} {...stylex.props(styles.svg)}>
          {segments.map((d, i) => {
            const cx = centers[i]
            const r = radii[i]
            const dim = hover !== null && hover !== i
            return (
              <g key={d.label} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)} {...stylex.props(styles.sphere, dim && styles.dim)}>
                <circle cx={cx} cy={cy} r={r} fill="transparent" stroke="#141316" strokeWidth={hover === i ? 1.5 : 1} opacity={hover === i ? 1 : 0.55} />
                {[0.25, 0.5, 0.75].map((f) => (
                  <ellipse key={f} cx={cx} cy={cy} rx={r * f} ry={r} fill="none" stroke="#141316" strokeWidth={0.6} opacity={0.25} />
                ))}
                {i === 0 ? <circle cx={cx - r} cy={cy} r={3} fill="#141316" /> : <circle cx={cx - r} cy={cy} r={4} fill="#F24C92" />}
              </g>
            )
          })}
        </svg>
        <p {...stylex.props(styles.stat)}>
          <span {...stylex.props(styles.big)}>{centerValue}</span>
          <span {...stylex.props(styles.per)}>/{centerLabel}</span>
        </p>
      </div>
      <dl {...stylex.props(styles.legend)}>
        {segments.map((d, i) => (
          <div
            key={d.label}
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
            {...stylex.props(styles.leg, hover !== null && hover !== i && styles.dim)}
          >
            <dt {...stylex.props(styles.dt)}>
              <span aria-hidden {...stylex.props(i === 0 ? styles.inkDot : styles.pinkDot)} />
              {d.label}
            </dt>
            <dd {...stylex.props(styles.legNum)}>{whole.format(d.value)}</dd>
            <dd {...stylex.props(styles.share)}>{((d.value / total) * 100).toFixed(1)}%</dd>
          </div>
        ))}
      </dl>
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
  summary: { display: "flex", alignItems: "center", gap: 28, flexWrap: "wrap" },
  svg: { display: "block", flexShrink: 1, maxWidth: "100%", height: "auto", overflow: "visible" },
  sphere: { transitionProperty: "opacity", transitionDuration: "150ms" },
  dim: { opacity: 0.4 },
  stat: { margin: 0, display: "flex", alignItems: "baseline", gap: 6 },
  big: { fontSize: 44, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  per: { fontSize: 14, color: "#66626C" },
  legend: { margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 16 },
  leg: { display: "grid", gap: 2, transitionProperty: "opacity", transitionDuration: "150ms" },
  dt: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#66626C" },
  inkDot: { width: 6, height: 6, borderRadius: 999, backgroundColor: "#141316", flexShrink: 0 },
  pinkDot: { width: 8, height: 8, borderRadius: 999, backgroundColor: "#F24C92", flexShrink: 0 },
  legNum: { margin: 0, fontSize: 30, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1.05, fontVariantNumeric: "tabular-nums" },
  share: { margin: 0, fontSize: 12, color: "#66626C", fontVariantNumeric: "tabular-nums" },
})
