import * as stylex from "@stylexjs/stylex"

import type { SparklineProps } from "../_contract"

const H = 22

/** A dark row: the label, a thin green trace with no axes, the latest value and the change since the first point. */
export function Sparkline({ values, label, current, upIsGood = true }: SparklineProps) {
  const first = values[0] ?? 0
  const last = values[values.length - 1] ?? 0
  const change = first ? (last - first) / Math.abs(first) : 0
  const flat = Math.abs(change) < 0.005
  const good = flat ? null : change > 0 === upIsGood
  const max = Math.max(...values)
  const min = Math.min(...values)
  const span = max - min || 1
  const pts = values.map((v, i) => `${(i / Math.max(1, values.length - 1)) * 100},${H - 2 - ((v - min) / span) * (H - 4)}`).join(" ")

  return (
    <div {...stylex.props(styles.row)}>
      <span {...stylex.props(styles.label)}>{label}</span>
      <span {...stylex.props(styles.spark)}>
        {values.length > 1 ? (
          <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" width="100%" height={H} aria-hidden {...stylex.props(styles.svg)}>
            <polyline points={pts} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          </svg>
        ) : null}
      </span>
      <span {...stylex.props(styles.num)}>{current}</span>
      <span {...stylex.props(styles.delta, good === true && styles.good, good === false && styles.bad)}>
        <span aria-hidden>{flat ? "→" : change > 0 ? "↑" : "↓"}</span>
        {Math.abs(change * 100).toFixed(0)}%<span {...stylex.props(styles.sr)}>{good === null ? ", no change" : good ? ", better" : ", worse"}</span>
      </span>
    </div>
  )
}

const styles = stylex.create({
  row: {
    boxSizing: "border-box",
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.4fr) minmax(48px, 1fr) auto 56px",
    alignItems: "center",
    gap: 10,
    width: "100%",
    minWidth: 0,
    paddingBlock: 10,
    paddingInline: 10,
    borderRadius: 14,
    backgroundColor: { default: "#141316", ":hover": "#222021" },
    color: "#F5F4F2",
    fontFamily: "inherit",
    fontSize: 13,
  },
  label: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  spark: { color: "#6ECC64", minWidth: 0 },
  svg: { display: "block", overflow: "visible" },
  num: { textAlign: "right", fontWeight: 400, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  delta: { display: "inline-flex", alignItems: "center", justifyContent: "flex-end", gap: 3, fontSize: 12, color: "#A6A3AB", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" },
  good: { color: "#6ECC64", fontWeight: 500 },
  bad: { color: "#F2C14E", fontWeight: 500 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
