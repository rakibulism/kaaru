"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
/** Ink first, off-hook red second, then warm grays and a soft red. */
const TONES = ["#141312", "#E1382D", "#CFCCC3", "#8E8B83", "#F2A79C", "#5F5D57"]
const R = 15.915 // circumference = 100

/**
 * A thick ring on a white tile inside the warm tray, with the total in its middle and a legend
 * beside it that carries the numbers in text. Hovering a slice or its legend row lifts it and
 * dims the rest.
 */
export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const total = segments.reduce((a, b) => a + b.value, 0) || 1
  let offset = 25
  const h = hover !== null ? segments[hover] : null
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.text)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.tile)}>
        <svg
          viewBox="0 0 42 42"
          role="img"
          aria-label={`${title}: ${segments.map((x) => `${x.label} ${Math.round((x.value / total) * 100)}%`).join(", ")}`}
          {...stylex.props(styles.svg)}
        >
          <circle cx="21" cy="21" r={R} {...stylex.props(styles.track)} />
          {segments.map((sl, i) => {
            const pct = (sl.value / total) * 100
            const el = (
              <circle
                key={sl.label}
                cx="21"
                cy="21"
                r={R}
                strokeDasharray={`${pct} ${100 - pct}`}
                strokeDashoffset={offset}
                onPointerEnter={() => setHover(i)}
                onPointerLeave={() => setHover(null)}
                {...stylex.props(styles.seg, styles.tone(TONES[i % TONES.length]), hover !== null && hover !== i && styles.dim, hover === i && styles.lift)}
              />
            )
            offset -= pct
            return el
          })}
          <text x="21" y={h ? 21.5 : 22} textAnchor="middle" {...stylex.props(styles.center)}>
            {h ? `${Math.round((h.value / total) * 100)}%` : centerValue}
          </text>
          <text x="21" y="26.5" textAnchor="middle" {...stylex.props(styles.centerSub)}>
            {h ? h.label : centerLabel}
          </text>
        </svg>
        <ul {...stylex.props(styles.legend)}>
          {segments.map((sl, i) => (
            <li
              key={sl.label}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
              {...stylex.props(styles.row, hover !== null && hover !== i && styles.rowDim)}
            >
              <span aria-hidden {...stylex.props(styles.sw, styles.swTone(TONES[i % TONES.length]))} />
              <span {...stylex.props(styles.label)}>{sl.label}</span>
              <span {...stylex.props(styles.value)}>{sl.value.toLocaleString("en-US")}</span>
              <span {...stylex.props(styles.share)}>{Math.round((sl.value / total) * 100)}%</span>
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
    backgroundColor: "#F8F7F3",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    borderRadius: { default: 28, [PHONE]: 24 },
    color: "#141312",
    fontFamily: "inherit",
  },
  text: { display: "grid", gap: 3, minWidth: 0 },
  title: { margin: 0, fontSize: 19, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.2 },
  lede: { margin: 0, fontSize: 13, color: "#5F5D57" },
  tile: {
    display: "flex",
    alignItems: "center",
    gap: 20,
    flexWrap: "wrap",
    padding: 16,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
  },
  svg: { width: 148, height: 148, flexShrink: 0, display: "block", overflow: "visible" },
  track: { fill: "none", stroke: "#E1DFD8", strokeWidth: 5 },
  seg: { fill: "none", strokeWidth: 5, cursor: "pointer", transitionProperty: "opacity, stroke-width", transitionDuration: "150ms" },
  tone: (c: string) => ({ stroke: c }),
  dim: { opacity: 0.25 },
  lift: { strokeWidth: 6 },
  center: { fontSize: 6, fontWeight: 300, letterSpacing: "-0.03em", fontFamily: "inherit", fill: "#141312" },
  centerSub: { fontSize: 2.8, fontFamily: "inherit", fill: "#5F5D57" },
  legend: { display: "grid", gap: 2, flexGrow: 1, flexBasis: 180, minWidth: 0, margin: 0, padding: 0, listStyle: "none" },
  row: {
    display: "grid",
    gridTemplateColumns: "10px minmax(0, 1fr) auto 40px",
    alignItems: "center",
    columnGap: 10,
    minHeight: 34,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "#ECEAE4",
    fontSize: 14,
    transitionProperty: "opacity",
    transitionDuration: "150ms",
  },
  rowDim: { opacity: 0.45 },
  sw: { width: 10, height: 10, borderRadius: 999 },
  swTone: (c: string) => ({ backgroundColor: c }),
  label: { minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  value: { fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  share: { textAlign: "right", fontSize: 12, color: "#5F5D57", fontVariantNumeric: "tabular-nums" },
})
