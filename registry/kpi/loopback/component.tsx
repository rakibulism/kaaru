import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

/** A frosted tile: label and change on top, a big light figure, then a barcode trend that fills the rest. */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  const flat = Math.abs(delta) < 0.05
  const up = delta > 0
  const good = flat ? null : up === upIsGood
  return (
    <section {...stylex.props(styles.tile)}>
      <div {...stylex.props(styles.top)}>
        <h2 {...stylex.props(styles.label)}>{label}</h2>
        <span {...stylex.props(styles.delta, good === true && styles.good, good === false && styles.bad)}>
          <span aria-hidden>{flat ? "No change" : `${up ? "▲" : "▼"} ${Math.abs(delta).toFixed(1)}%`}</span>
          <span {...stylex.props(styles.sr)}>
            {flat ? "no change" : `${up ? "up" : "down"} ${Math.abs(delta).toFixed(1)} percent, ${good ? "better" : "worse"}`}
          </span>
        </span>
      </div>
      <p {...stylex.props(styles.value)}>
        <Figure value={value} unit={unit} />
      </p>
      {trend && trend.length > 1 ? <TileBars values={trend} /> : null}
      <p {...stylex.props(styles.hint)}>{comparison}</p>
    </section>
  )
}

/** Prefix and unit set small and raised beside a big light number. */
function Figure({ value, unit }: { value: string; unit?: string }) {
  const m = /^([^\d-]*)(-?[\d.,:]+)(.*)$/.exec(value)
  const pre = m ? m[1] : ""
  const num = m ? m[2] : value
  const post = [m ? m[3].trim() : "", unit ?? ""].filter(Boolean).join(" ")
  return (
    <span {...stylex.props(styles.fig)}>
      {pre ? <span {...stylex.props(styles.small)}>{pre}</span> : null}
      <span>{num}</span>
      {post ? <span {...stylex.props(styles.small, styles.after)}>{post}</span> : null}
    </span>
  )
}

/** Hairline bars that stretch to the tile's height, the latest in mint, a dashed line at the average. */
function TileBars({ values }: { values: number[] }) {
  const n = values.length
  const max = Math.max(...values) || 1
  const min = Math.min(...values)
  const floor = Math.max(0, min - (max - min) * 0.6)
  const h = (v: number) => 6 + ((v - floor) / (max - floor || 1)) * 92
  const mean = values.reduce((a, v) => a + v, 0) / n
  const step = 100 / n
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden {...stylex.props(styles.svg)}>
      {values.map((v, i) => {
        const last = i === n - 1
        const w = last ? Math.min(2.6, step * 0.7) : Math.min(0.9, step * 0.35)
        return <rect key={i} x={i * step + (step - w) / 2} y={100 - h(v)} width={w} height={h(v)} {...stylex.props(last ? styles.now : styles.bar)} />
      })}
      <line x1="0" x2="100" y1={100 - h(mean)} y2={100 - h(mean)} vectorEffect="non-scaling-stroke" {...stylex.props(styles.mean)} />
    </svg>
  )
}

const styles = stylex.create({
  tile: {
    position: "relative",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 14,
    width: "100%",
    minWidth: 0,
    padding: 20,
    backgroundColor: "rgba(236,237,241,.92)",
    backdropFilter: "blur(24px) saturate(1.5)",
    WebkitBackdropFilter: "blur(24px) saturate(1.5)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.75)",
    borderRadius: 4,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  top: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 },
  label: { margin: 0, minWidth: 0, fontSize: 14, fontWeight: 400 },
  delta: { position: "relative", fontSize: 12, fontWeight: 500, color: "#5A5A5A", whiteSpace: "nowrap" },
  good: { color: "#176F35" },
  bad: { color: "#B3322B" },
  value: { margin: 0, display: "flex", justifyContent: "center", paddingBlock: 2 },
  fig: { display: "inline-flex", alignItems: "flex-start", fontSize: 44, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  small: { fontSize: "0.38em", fontWeight: 400, letterSpacing: 0, marginTop: "0.12em" },
  after: { marginLeft: "0.12em" },
  svg: { display: "block", width: "100%", height: 64, overflow: "visible" },
  bar: { fill: "#B4B7C0" },
  now: { fill: "#76FB91", stroke: "#5A5A5A", strokeWidth: 0.75, vectorEffect: "non-scaling-stroke" },
  mean: { stroke: "#5A5A5A", strokeWidth: 1, strokeDasharray: "2 4", opacity: 0.4 },
  hint: { margin: 0, fontSize: 12, fontWeight: 300, color: "#5A5A5A" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
