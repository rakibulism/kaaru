"use client"

import { useId, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/* Working green, sky, amber, idle, then two quiet extras for a fifth and sixth part. */
const TONES = ["#5FD08E", "#7DB6FF", "#F2B85A", "rgba(255,255,255,.22)", "#A9A8C2", "#2F7CF6"]

const R = 52
const C = 2 * Math.PI * R

export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const id = useId()
  const [hover, setHover] = useState<number | null>(null)
  const total = segments.reduce((a, s) => a + s.value, 0) || 1
  const gap = segments.length > 1 ? 3.2 : 0
  let at = 0

  return (
    <section aria-labelledby={id} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 id={id} {...stylex.props(styles.title)}>
          {title}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.body)}>
        <span {...stylex.props(styles.ringWrap)}>
          <svg
            viewBox="0 0 128 128"
            width="128"
            height="128"
            role="img"
            aria-label={`${title}: ${segments.map((s) => `${s.label} ${Math.round((s.value / total) * 100)}%`).join(", ")}`}
          >
            {segments.map((s, i) => {
              const len = Math.max(0.5, (s.value / total) * C - gap)
              const offset = -at
              at += (s.value / total) * C
              return (
                <circle
                  key={s.label}
                  cx="64"
                  cy="64"
                  r={R}
                  transform="rotate(-90 64 64)"
                  strokeDasharray={`${len} ${C - len}`}
                  strokeDashoffset={offset}
                  onPointerEnter={() => setHover(i)}
                  onPointerLeave={() => setHover(null)}
                  {...stylex.props(styles.arc, styles.stroke(TONES[i % TONES.length]), hover !== null && hover !== i && styles.dim)}
                />
              )
            })}
          </svg>
          <span {...stylex.props(styles.center)}>
            <span {...stylex.props(styles.centerNum)}>{hover === null ? centerValue : segments[hover].value.toLocaleString("en-US")}</span>
            <span {...stylex.props(styles.centerCap)}>{hover === null ? centerLabel : segments[hover].label}</span>
          </span>
        </span>
        <ul {...stylex.props(styles.legend)}>
          {segments.map((s, i) => (
            <li
              key={s.label}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
              {...stylex.props(styles.row, hover !== null && hover !== i && styles.dim)}
            >
              <span aria-hidden {...stylex.props(styles.swatch, styles.bg(TONES[i % TONES.length]))} />
              <span {...stylex.props(styles.rowLabel)}>{s.label}</span>
              <span {...stylex.props(styles.rowNum)}>{s.value.toLocaleString("en-US")}</span>
              <span {...stylex.props(styles.share)}>{Math.round((s.value / total) * 100)}%</span>
            </li>
          ))}
        </ul>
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
    backgroundColor: "#17162B",
    borderRadius: { default: 26, [PHONE]: 24 },
    color: "#FFFFFF",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3 },
  title: { margin: 0, fontSize: 18, fontWeight: 450, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#A9A8C2" },
  body: { display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" },
  ringWrap: { position: "relative", display: "grid", placeItems: "center", width: 128, height: 128, flexShrink: 0 },
  arc: { fill: "none", strokeWidth: 9, strokeLinecap: "butt", cursor: "pointer", transitionProperty: "opacity", transitionDuration: "150ms" },
  stroke: (c: string) => ({ stroke: c }),
  bg: (c: string) => ({ backgroundColor: c }),
  dim: { opacity: 0.35 },
  center: { position: "absolute", inset: 0, display: "grid", placeContent: "center", justifyItems: "center", lineHeight: 1, pointerEvents: "none", textAlign: "center" },
  centerNum: { fontSize: 30, fontWeight: 300, letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" },
  centerCap: { fontSize: 11, color: "#A9A8C2", marginTop: 4, maxWidth: 92, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  legend: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 7, flexGrow: 1, minWidth: 150 },
  row: { display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, transitionProperty: "opacity", transitionDuration: "150ms" },
  swatch: { width: 8, height: 8, flexShrink: 0, borderRadius: 999 },
  rowLabel: { flexGrow: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  rowNum: { fontVariantNumeric: "tabular-nums", fontWeight: 500 },
  share: { width: 36, textAlign: "right", fontSize: 12, color: "#A9A8C2", fontVariantNumeric: "tabular-nums" },
})
