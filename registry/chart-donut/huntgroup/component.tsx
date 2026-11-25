"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const COLORS = ["#151515", "#8F6BD6", "#EA8DA8", "#F3B562", "#93B4EA", "#94D7BF"]

function split(text: string) {
  const m = /^([^.%]*?)([.%].*)?$/.exec(text)
  return { main: m?.[1] ?? text, tail: m?.[2] ?? "" }
}

/** Share of a whole on a blush panel: the total in big light numerals, one segmented bar, then each part with a thin progress line. */
export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const [active, setActive] = useState<number | null>(null)
  const total = segments.reduce((a, s) => a + s.value, 0) || 1
  const [first, ...rest] = title.split(" ")
  const { main, tail } = split(centerValue)

  return (
    <section aria-label={title} {...stylex.props(styles.panel)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span>{first}</span>
          {rest.length ? <span {...stylex.props(styles.titleRest)}> {rest.join(" ")}</span> : null}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>

      <p {...stylex.props(styles.total)}>
        <span aria-hidden="true" {...stylex.props(styles.fig)}>
          {main}
          {tail ? <span {...stylex.props(styles.figTail)}>{tail}</span> : null}
        </span>
        <span {...stylex.props(styles.sr)}>{centerValue}</span>
        <span {...stylex.props(styles.totalLabel)}>{centerLabel}</span>
      </p>

      <div aria-hidden="true" {...stylex.props(styles.stack)}>
        {segments.map((s, i) => (
          <span
            key={s.label}
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => setActive(null)}
            style={{ width: `${(s.value / total) * 100}%`, backgroundColor: COLORS[i % COLORS.length] }}
            {...stylex.props(styles.seg, active !== null && active !== i && styles.dim)}
          />
        ))}
      </div>

      <ul {...stylex.props(styles.lines)}>
        {segments.map((s, i) => {
          const share = (s.value / total) * 100
          return (
            <li
              key={s.label}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
              {...stylex.props(styles.line, active !== null && active !== i && styles.dim)}
            >
              <span {...stylex.props(styles.lineTop)}>
                <span aria-hidden="true" style={{ backgroundColor: COLORS[i % COLORS.length] }} {...stylex.props(styles.swatch)} />
                <span {...stylex.props(styles.lineName)}>{s.label}</span>
                <span {...stylex.props(styles.share)}>{share.toFixed(1)}%</span>
                <span {...stylex.props(styles.lineVal)}>{s.value.toLocaleString("en-US")}</span>
              </span>
              <span aria-hidden="true" {...stylex.props(styles.progress)}>
                <span style={{ width: `${share}%` }} {...stylex.props(styles.progressFill)} />
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  panel: {
    position: "relative",
    minWidth: 0,
    boxSizing: "border-box",
    padding: { default: 22, [PHONE]: 18 },
    borderRadius: { default: 28, [PHONE]: 22 },
    backgroundImage: "radial-gradient(100% 80% at 90% 0%, rgba(253,230,236,1), transparent 60%), linear-gradient(160deg, #FFF6F8, #FBD9E3 70%, #F6E8F7)",
    color: "#151515",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 4, marginBottom: 16 },
  title: { margin: 0, fontSize: { default: 22, [PHONE]: 20 }, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.15 },
  titleRest: { color: "#9A9DA2" },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5F6267" },
  total: { margin: 0, display: "flex", alignItems: "baseline", flexWrap: "wrap", gap: 12, marginBottom: 14 },
  fig: {
    display: "inline-flex",
    alignItems: "baseline",
    fontSize: { default: 64, [PHONE]: 52 },
    fontWeight: 300,
    letterSpacing: "-0.04em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  figTail: { fontSize: "0.5em", color: "#5F6267", letterSpacing: "-0.01em", marginLeft: "0.04em" },
  totalLabel: { fontSize: 14, fontWeight: 600, color: "#5F6267" },
  stack: { display: "flex", gap: 3, height: 10, marginBottom: 14 },
  seg: {
    height: "100%",
    minWidth: 6,
    borderRadius: 999,
    transitionProperty: "opacity",
    transitionDuration: "140ms",
  },
  dim: { opacity: 0.35 },
  lines: { listStyle: "none", margin: 0, padding: 0, display: "grid" },
  line: {
    display: "grid",
    gap: 6,
    paddingBlock: 10,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(21,21,21,.08)",
    transitionProperty: "opacity",
    transitionDuration: "140ms",
  },
  lineTop: { display: "flex", alignItems: "center", gap: 10, minHeight: 24, fontSize: 14 },
  swatch: { width: 8, height: 8, borderRadius: 999, flexShrink: 0 },
  lineName: { flexGrow: 1, minWidth: 0, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  share: { fontSize: 12, fontWeight: 500, color: "#5F6267", fontVariantNumeric: "tabular-nums" },
  lineVal: { minWidth: 56, textAlign: "right", fontWeight: 600, fontVariantNumeric: "tabular-nums" },
  progress: { position: "relative", height: 2, borderRadius: 999, backgroundColor: "rgba(21,21,21,.1)", marginLeft: 18 },
  progressFill: { position: "absolute", left: 0, top: 0, bottom: 0, borderRadius: 999, backgroundColor: "#151515" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
