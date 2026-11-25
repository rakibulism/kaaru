"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps } from "../_contract"

const DOTS = 100
const COLUMNS = 20
const SIZE = 100 / COLUMNS

/** Share of a whole as a 100-dot field on the black card: one dot per percent, each part in its own dot style. */
export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const [active, setActive] = useState<number | null>(null)
  const total = segments.reduce((a, s) => a + s.value, 0) || 1
  const pcts = segments.map((s) => (s.value / total) * 100)
  const counts = allot(pcts)
  const kinds: number[] = counts.flatMap((c, k) => Array.from({ length: c }, () => k))
  const rows = Math.ceil(DOTS / COLUMNS)

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.hero)}>
        <p {...stylex.props(styles.big)}>{centerValue}</p>
        <p {...stylex.props(styles.caption)}>{centerLabel}</p>
      </div>
      <svg viewBox={`0 0 100 ${rows * SIZE}`} role="img" aria-label={segments.map((s, i) => `${s.label} ${pcts[i].toFixed(0)}%`).join(", ")} {...stylex.props(styles.svg)}>
        {kinds.map((k, i) => (
          <circle
            key={i}
            cx={(i % COLUMNS) * SIZE + SIZE / 2}
            cy={Math.floor(i / COLUMNS) * SIZE + SIZE / 2}
            r={SIZE * 0.36}
            {...stylex.props(styles.dot, DOT[k % DOT.length], active !== null && active !== k && styles.dim)}
          />
        ))}
      </svg>
      <ul aria-label={title} {...stylex.props(styles.legend)}>
        {segments.map((s, i) => (
          <li
            key={s.label}
            tabIndex={0}
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            {...stylex.props(styles.key)}
          >
            <span aria-hidden {...stylex.props(styles.sw, SWATCH[i % SWATCH.length])} />
            {s.label}
            <strong {...stylex.props(styles.num)}>{pcts[i].toFixed(0)}%</strong>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Whole dots per part that add up to exactly DOTS (largest remainder). */
function allot(pcts: number[]) {
  const raw = pcts.map((p) => (p / 100) * DOTS)
  const out = raw.map(Math.floor)
  let left = DOTS - out.reduce((a, b) => a + b, 0)
  const order = raw.map((r, i) => ({ i, f: r - Math.floor(r) })).sort((a, b) => b.f - a.f)
  for (const o of order) {
    if (left <= 0) break
    out[o.i] += 1
    left -= 1
  }
  return out
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 24, "@media (max-width: 480px)": 18 },
    borderRadius: 28,
    backgroundColor: "#1A1A1C",
    color: "#FFFFFF",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3 },
  title: { margin: 0, fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#B5B5B6" },
  hero: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16, flexWrap: "wrap" },
  big: { margin: 0, fontSize: { default: 72, "@media (max-width: 480px)": 56 }, fontWeight: 300, letterSpacing: "-0.06em", lineHeight: 0.85, fontVariantNumeric: "tabular-nums" },
  caption: { margin: 0, maxWidth: 130, fontSize: 13, lineHeight: 1.35, color: "#B5B5B6", textAlign: "right" },
  svg: { display: "block", width: "100%", height: "auto" },
  dot: { transitionProperty: "opacity", transitionDuration: "160ms" },
  dim: { opacity: 0.2 },
  d0: { fill: "#DCFF44" },
  d1: { fill: "none", stroke: "#DCFF44", strokeWidth: 0.45 },
  d2: { fill: "none", stroke: "#E9675A", strokeWidth: 0.45 },
  d3: { fill: "#E9675A" },
  d4: { fill: "#FDD63E" },
  d5: { fill: "none", stroke: "#B5B5B6", strokeWidth: 0.45 },
  legend: { display: "flex", flexWrap: "wrap", columnGap: 16, rowGap: 8, margin: 0, padding: 0, listStyle: "none", fontSize: 13, color: "#B5B5B6" },
  key: { display: "inline-flex", alignItems: "center", gap: 6, borderRadius: 6, cursor: "default", outlineOffset: 3 },
  num: { color: "#FFFFFF", fontWeight: 600 },
  sw: { boxSizing: "border-box", width: 9, height: 9, borderRadius: 999 },
  s0: { backgroundColor: "#DCFF44" },
  s1: { borderWidth: 1.5, borderStyle: "solid", borderColor: "#DCFF44" },
  s2: { borderWidth: 1.5, borderStyle: "solid", borderColor: "#E9675A" },
  s3: { backgroundColor: "#E9675A" },
  s4: { backgroundColor: "#FDD63E" },
  s5: { borderWidth: 1.5, borderStyle: "solid", borderColor: "#B5B5B6" },
})

const DOT = [styles.d0, styles.d1, styles.d2, styles.d3, styles.d4, styles.d5]
const SWATCH = [styles.s0, styles.s1, styles.s2, styles.s3, styles.s4, styles.s5]
