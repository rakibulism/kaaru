import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

/**
 * One business number on a soft, blurred color wash: label, a 32px figure, then the change in ink
 * with an arrow and the comparison. Trend points draw as hairline ticks with the latest in coral.
 */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  const flat = Math.abs(delta) < 0.05
  const up = delta > 0
  const good = up === upIsGood
  return (
    <section {...stylex.props(s.tile)}>
      <span aria-hidden {...stylex.props(s.artClip)}>
        <span {...stylex.props(s.art)} />
      </span>
      <h2 {...stylex.props(s.label)}>{label}</h2>
      <div {...stylex.props(s.row)}>
        <p {...stylex.props(s.value)}>
          {value}
          {unit ? <span {...stylex.props(s.unit)}>{unit}</span> : null}
        </p>
        {trend && trend.length > 1 ? <Ticks values={trend} /> : null}
      </div>
      <div {...stylex.props(s.foot)}>
        <span {...stylex.props(s.delta)}>
          <span aria-hidden>{flat ? "No change" : `${up ? "▲" : "▼"} ${Math.abs(delta).toFixed(1)}%`}</span>
          <span {...stylex.props(s.sr)}>
            {flat ? "no change" : `${up ? "up" : "down"} ${Math.abs(delta).toFixed(1)} percent, ${good ? "better" : "worse"}`}
          </span>
        </span>
        <span {...stylex.props(s.hint)}>{comparison}</span>
      </div>
    </section>
  )
}

function Ticks({ values }: { values: number[] }) {
  const W = 88
  const H = 30
  const min = Math.min(...values)
  const span = Math.max(...values) - min || 1
  const step = (W - 2) / (values.length - 1)
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden {...stylex.props(s.svg)}>
      {values.map((v, i) => {
        const h = 4 + ((v - min) / span) * (H - 4)
        const last = i === values.length - 1
        return <rect key={i} x={1 + i * step - 0.75} y={H - h} width={1.5} height={h} rx={0.75} fill={last ? "#F04452" : "#556265"} fillOpacity={last ? 1 : 0.45} />
      })}
    </svg>
  )
}

const s = stylex.create({
  tile: {
    position: "relative",
    isolation: "isolate",
    display: "grid",
    gap: 10,
    alignContent: "start",
    minWidth: 0,
    padding: 20,
    borderRadius: 22,
    backgroundColor: "#EEF2F5",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.6)",
    color: "#0E1515",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  artClip: { position: "absolute", inset: 0, zIndex: -1, overflow: "hidden", borderRadius: "inherit", pointerEvents: "none" },
  /** The source tile carries a blurred photo; here a blurred wash of the same teal, sky and orange. */
  art: {
    position: "absolute",
    inset: "-12%",
    backgroundImage:
      "radial-gradient(60% 70% at 85% 10%, #9FD6E4 0%, rgba(159,214,228,0) 70%), radial-gradient(55% 60% at 10% 100%, #FFD9A0 0%, rgba(255,217,160,0) 70%), linear-gradient(160deg, #F3F7F8 0%, #E4EEF1 100%)",
    filter: "blur(18px)",
  },
  label: { margin: 0, fontSize: 14, fontWeight: 500 },
  row: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 8, minWidth: 0 },
  value: { margin: 0, fontSize: 32, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.05, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  unit: { marginLeft: 2, fontSize: 18, color: "#556265" },
  svg: { display: "block", flexShrink: 1, minWidth: 0, maxWidth: "45%" },
  foot: { display: "grid", gap: 2 },
  delta: { fontSize: 12, fontWeight: 500, color: "#0E1515", whiteSpace: "nowrap" },
  hint: { fontSize: 12, color: "#0E1515" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
