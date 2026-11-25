import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

/** A round white tile: muted label with a hairline spark, a big thin figure, and a square tag for the change. */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  const flat = Math.abs(delta) < 0.05
  const up = delta > 0
  const good = flat ? null : up === upIsGood
  const m = /^([^\d-]*)(-?[\d.,:]+)(.*)$/.exec(value)
  const pre = m ? m[1] : ""
  const num = m ? m[2] : value
  const post = [m ? m[3].trim() : "", unit ?? ""].filter(Boolean).join(" ")
  return (
    <section {...stylex.props(styles.tile)}>
      <div {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.label)}>{label}</h2>
        {trend && trend.length > 1 ? <Sparkline values={trend} /> : null}
      </div>
      <p {...stylex.props(styles.fig)}>
        {pre ? <span {...stylex.props(styles.unit)}>{pre}</span> : null}
        {num}
        {post ? <span {...stylex.props(styles.unit, styles.after)}>{post}</span> : null}
      </p>
      <div {...stylex.props(styles.foot)}>
        <span {...stylex.props(styles.tag, good === true && styles.good, good === false && styles.bad)}>
          <span aria-hidden>{flat ? "0.0%" : `${up ? "↑" : "↓"} ${Math.abs(delta).toFixed(1)}%`}</span>
          <span {...stylex.props(styles.sr)}>{flat ? "no change" : `${up ? "up" : "down"} ${Math.abs(delta).toFixed(1)} percent, ${good ? "better" : "worse"}`}</span>
        </span>
        <span {...stylex.props(styles.note)}>{comparison}</span>
      </div>
    </section>
  )
}

/** A hairline trend on a dotted baseline, ending on a yellow dot with an ink edge. */
function Sparkline({ values, width = 64, height = 26 }: { values: number[]; width?: number; height?: number }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const x = (i: number) => (i / (values.length - 1)) * (width - 8) + 2
  const y = (v: number) => height - 4 - ((v - min) / span) * (height - 8)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  const last = values.length - 1
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden {...stylex.props(styles.svg)}>
      <line x1={0} x2={width} y1={height - 1} y2={height - 1} stroke="#DCDCD7" strokeWidth={1} strokeDasharray="1 3" />
      <path d={d} fill="none" stroke="#0A0A0A" strokeWidth={1.25} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(last)} cy={y(values[last])} r={3.5} fill="#F1F42B" stroke="#0A0A0A" strokeWidth={1} />
    </svg>
  )
}

const styles = stylex.create({
  tile: {
    position: "relative",
    boxSizing: "border-box",
    display: "grid",
    gap: 16,
    alignContent: "space-between",
    width: "100%",
    minWidth: 0,
    minHeight: 168,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 },
  label: { margin: 0, fontSize: 14, fontWeight: 400, color: "#62625C" },
  svg: { display: "block", overflow: "visible", flexShrink: 0 },
  fig: {
    margin: 0,
    display: "inline-flex",
    alignItems: "flex-start",
    fontSize: { default: 40, "@media (max-width: 420px)": 34 },
    fontWeight: 300,
    letterSpacing: "-0.035em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  unit: { fontSize: "0.46em", fontWeight: 400, letterSpacing: 0, lineHeight: 1, marginTop: "0.12em", marginRight: "0.06em" },
  after: { marginRight: 0, marginLeft: "0.08em" },
  foot: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", minHeight: 22 },
  tag: {
    display: "inline-flex",
    alignItems: "center",
    height: 22,
    paddingInline: 6,
    borderRadius: 3,
    backgroundColor: "#E3E3DE",
    color: "#0A0A0A",
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  good: { backgroundColor: "#F1F42B", color: "#0A0A0A" },
  bad: { backgroundColor: "#0A0A0A", color: "#FFFFFF" },
  note: { fontSize: 12, color: "#62625C" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
