"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const fmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })

/** A bar list: label, a lime fill over a hatched track, and the figure. The highlighted row keeps the lime. */
export function BarChart({ title, subtitle, data, unit = "", highlight }: BarChartProps) {
  const [hover, setHover] = useState<string | null>(null)
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.list)} onPointerLeave={() => setHover(null)}>
        {data.map((d) => {
          const lit = highlight ? d.label === highlight : true
          const dim = hover !== null && hover !== d.label
          return (
            <li
              key={d.label}
              tabIndex={0}
              aria-label={`${d.label}: ${fmt.format(d.value)}${unit}`}
              onPointerEnter={() => setHover(d.label)}
              onFocus={() => setHover(d.label)}
              onBlur={() => setHover(null)}
              {...stylex.props(styles.row, dim && styles.dim)}
            >
              <span {...stylex.props(styles.label, d.label === highlight && styles.labelOn)}>{d.label}</span>
              <span aria-hidden {...stylex.props(styles.track)}>
                <span {...stylex.props(styles.fill, lit ? styles.lime : styles.gray, styles.w((d.value / max) * 100))} />
              </span>
              <span {...stylex.props(styles.amt)}>
                {fmt.format(d.value)}
                {unit}
              </span>
            </li>
          )
        })}
      </ul>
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
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 },
  row: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 104px) minmax(0, 1fr) auto",
    alignItems: "center",
    gap: 10,
    fontSize: 13,
    borderRadius: 6,
    outlineColor: "#d7ff00",
    outlineOffset: 3,
    transitionProperty: "opacity",
    transitionDuration: "140ms",
  },
  dim: { opacity: 0.45 },
  label: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  labelOn: { fontWeight: 600 },
  track: {
    display: "block",
    height: 12,
    borderRadius: 999,
    backgroundImage: "repeating-linear-gradient(-45deg, #3d3e36 0 5px, transparent 5px 10px)",
    overflow: "hidden",
  },
  fill: { display: "block", height: "100%", borderRadius: 999, transitionProperty: "width", transitionDuration: "300ms" },
  lime: { backgroundColor: "#d7ff00" },
  gray: { backgroundColor: "#5a5a5a" },
  w: (pct: number) => ({ width: `${pct}%` }),
  amt: { minWidth: 56, textAlign: "right", fontVariantNumeric: "tabular-nums" },
})
