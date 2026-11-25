import * as stylex from "@stylexjs/stylex"

import type { GaugeProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const CELLS = 60

function split(text: string) {
  const m = /^([^.%]*?)([.%].*)?$/.exec(text)
  return { main: m?.[1] ?? text, tail: m?.[2] ?? "" }
}

/** Lemon-to-mint score card: one huge light number over a dot matrix where the filled dots are the share reached. */
export function Gauge({ title, subtitle, value, max, display, unit, goodAbove, caption }: GaugeProps) {
  const share = Math.max(0, Math.min(1, value / (max || 1)))
  const filled = Math.round(share * CELLS)
  const goodCell = goodAbove !== undefined ? Math.min(CELLS - 1, Math.max(0, Math.round((goodAbove / (max || 1)) * CELLS) - 1)) : -1
  const { main, tail } = split(display)
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.kicker)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.score)}>
        <span role="img" aria-label={`${display}${unit ? ` ${unit}` : ""} of ${max}`} {...stylex.props(styles.fig)}>
          <span aria-hidden="true">{main}</span>
          {tail ? (
            <span aria-hidden="true" {...stylex.props(styles.figTail)}>
              {tail}
            </span>
          ) : null}
        </span>
        {unit || caption ? (
          <span {...stylex.props(styles.scoreLabel)}>
            {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
            {caption ? <span>{caption}</span> : null}
          </span>
        ) : null}
      </div>
      <div aria-hidden="true" {...stylex.props(styles.matrix)}>
        {Array.from({ length: CELLS }, (_, i) => (
          <span key={i} {...stylex.props(styles.cell, i < filled && styles.cellOn, i === goodCell && styles.cellGoal)} />
        ))}
      </div>
    </section>
  )
}

const styles = stylex.create({
  card: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: 14,
    minWidth: 0,
    minHeight: 320,
    boxSizing: "border-box",
    padding: { default: 22, [PHONE]: 18 },
    borderRadius: { default: 28, [PHONE]: 22 },
    overflow: "hidden",
    backgroundImage:
      "radial-gradient(90% 70% at 15% 0%, rgba(255,255,255,.7), transparent 60%), linear-gradient(170deg, #F4EE80 0%, #B9E2A6 45%, #6FC39B 100%)",
    color: "#151515",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 8 },
  kicker: {
    margin: 0,
    fontSize: { default: 13, [PHONE]: 12 },
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#151515",
  },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "rgba(21,21,21,.72)" },
  score: { display: "grid", gap: 8, marginTop: "auto", paddingTop: 8 },
  fig: {
    display: "inline-flex",
    alignItems: "baseline",
    fontSize: { default: 88, [PHONE]: 72 },
    fontWeight: 300,
    letterSpacing: "-0.04em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  figTail: { fontSize: "0.5em", color: "rgba(21,21,21,.62)", letterSpacing: "-0.01em", marginLeft: "0.04em" },
  scoreLabel: { display: "inline-flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontSize: 14, fontWeight: 600 },
  unit: {
    paddingBlock: 3,
    paddingInline: 8,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.6)",
    fontSize: 12,
    fontWeight: 700,
  },
  matrix: { display: "grid", gridTemplateColumns: "repeat(20, 1fr)", gap: 5 },
  cell: { aspectRatio: "1", borderRadius: 999, backgroundColor: "rgba(255,255,255,.55)", boxSizing: "border-box" },
  cellOn: { backgroundColor: "#151515" },
  cellGoal: { borderWidth: 2, borderStyle: "solid", borderColor: "#EDF25C" },
})
