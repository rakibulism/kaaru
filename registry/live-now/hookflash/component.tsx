import * as stylex from "@stylexjs/stylex"
import type { ReactNode } from "react"

import type { LiveItem, LiveNowProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * The signature aurora card (gold, coral, magenta): a large thin title, then one column per live
 * number in big thin type with its unit and name, a burnt-ink trace when there is history, and a
 * dot whose fill follows the tone.
 */
export function LiveNow({ title, subtitle, items }: LiveNowProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span aria-hidden {...stylex.props(styles.pulse)} />
          {title}
        </h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.items)}>
        {items.map((it) => (
          <Item key={it.id} item={it} />
        ))}
      </ul>
    </section>
  )
}

const TONE_WORD = { positive: "good", warning: "watch", critical: "urgent", neutral: "" } as const

function Item({ item }: { item: LiveItem }) {
  const tone = item.tone ?? "neutral"
  return (
    <li {...stylex.props(styles.item)}>
      <span {...stylex.props(styles.name)}>
        <span aria-hidden {...stylex.props(styles.dot, styles[tone])} />
        {item.label}
        {TONE_WORD[tone] ? <span {...stylex.props(styles.sr)}>{`, ${TONE_WORD[tone]}`}</span> : null}
      </span>
      {item.limit && item.limit.max > 0 ? (
        <Gauge value={item.limit.value} max={item.limit.max} label={`${item.label}: ${item.limit.value} of ${item.limit.max}`}>
          <span {...stylex.props(styles.gaugeNum)}>{item.value}</span>
          <span {...stylex.props(styles.unit)}>{item.unit ?? `of ${item.limit.max}`}</span>
        </Gauge>
      ) : (
        <>
          <span {...stylex.props(styles.figure)}>
            <span {...stylex.props(styles.num)}>{item.value}</span>
            {item.unit ? <span {...stylex.props(styles.unit)}>{item.unit}</span> : null}
          </span>
          {item.trend && item.trend.length > 1 ? <Trace values={item.trend} /> : <span aria-hidden {...stylex.props(styles.traceGap)} />}
        </>
      )}
    </li>
  )
}

/** The arc opens at the bottom: 240 degrees from lower left, over the top, to lower right. */
const G_START = 150
const G_SWEEP = 240
const rad = (deg: number) => (deg * Math.PI) / 180

/**
 * Used of a limit as the score gauge: a dotted outer ring, a white hairline track, the used part as a
 * burnt-ink arc, a tick at 75% and a flame knob at the value, with 0 and the max under the ends.
 */
function Gauge({ value, max, label, children }: { value: number; max: number; label: string; children: ReactNode }) {
  const w = 200
  const cx = w / 2
  const cy = w / 2
  const r = 74
  const ring = r + 12
  const pct = Math.max(0, Math.min(1, value / max))
  const at = (p: number, radius = r) => {
    const a = rad(G_START + G_SWEEP * p)
    return { x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a) }
  }
  const arc = (p0: number, p1: number, radius: number) => {
    const a = at(p0, radius)
    const b = at(p1, radius)
    const large = G_SWEEP * (p1 - p0) > 180 ? 1 : 0
    return `M${a.x.toFixed(2)} ${a.y.toFixed(2)} A${radius} ${radius} 0 ${large} 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`
  }
  const knob = at(pct)
  const h = Math.round(cy + r * Math.sin(rad(30)) + 36)
  const lo = at(0)
  const hi = at(1)
  const m0 = at(0.75, r - 7)
  const m1 = at(0.75, r + 7)
  return (
    <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} {...stylex.props(styles.gauge)}>
      <svg viewBox={`0 0 ${w} ${h}`} aria-hidden {...stylex.props(styles.gaugeSvg)}>
        <path d={arc(0, 1, ring)} fill="none" stroke="#1E1214" strokeOpacity={0.32} strokeWidth={1.6} strokeDasharray="0.1 5.2" strokeLinecap="round" />
        <path d={arc(0, 1, r)} fill="none" stroke="rgba(255,255,255,.5)" strokeWidth={2.5} />
        {pct > 0.002 ? <path d={arc(0, pct, r)} fill="none" stroke="#1E1214" strokeWidth={4} strokeLinecap="round" /> : null}
        <line x1={m0.x} y1={m0.y} x2={m1.x} y2={m1.y} stroke="#1E1214" strokeOpacity={0.45} strokeWidth={1.5} strokeLinecap="round" />
        <circle cx={knob.x} cy={knob.y} r={10} fill="#FF7A3D" stroke="#1E1214" strokeWidth={1.6} />
        <circle cx={knob.x - 2.4} cy={knob.y - 1.6} r={1.3} fill="#1E1214" />
        <circle cx={knob.x + 2.4} cy={knob.y - 1.6} r={1.3} fill="#1E1214" />
        <text x={lo.x - 2} y={lo.y + 28} textAnchor="middle" {...stylex.props(styles.gaugeEnd)}>
          0
        </text>
        <text x={hi.x + 2} y={hi.y + 28} textAnchor="middle" {...stylex.props(styles.gaugeEnd)}>
          {max}
        </text>
      </svg>
      <div {...stylex.props(styles.gaugeCenter)}>{children}</div>
    </div>
  )
}

function Trace({ values }: { values: number[] }) {
  const W = 120
  const H = 26
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const d = values
    .map((v, i) => `${i ? "L" : "M"}${((i / (values.length - 1)) * (W - 2) + 1).toFixed(1)} ${(H - 2 - ((v - min) / span) * (H - 4)).toFixed(1)}`)
    .join(" ")
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden {...stylex.props(styles.trace)}>
      <path d={d} fill="none" stroke="#1E1214" strokeWidth={1.75} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

const breathe = stylex.keyframes({ "0%, 100%": { opacity: 1 }, "50%": { opacity: 0.35 } })

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    borderRadius: { default: 28, [PHONE]: 24 },
    backgroundColor: "#FF9A5C",
    backgroundImage:
      "radial-gradient(60% 90% at 0% 0%, #FFC857 0%, transparent 70%), radial-gradient(55% 80% at 100% 100%, #F0508A 0%, transparent 72%), radial-gradient(45% 60% at 55% 110%, #FF6B6B 0%, transparent 70%), linear-gradient(120deg, #FFC857 0%, #FFB36B 48%, #FF6F61 78%, #F2709D 100%)",
    color: "#1E1214",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3, minWidth: 0 },
  title: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    margin: 0,
    fontSize: { default: 30, [PHONE]: 26 },
    fontWeight: 300,
    letterSpacing: "-0.02em",
    lineHeight: 1.1,
  },
  pulse: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: "#1E1214",
    flexShrink: 0,
    animationName: breathe,
    animationDuration: "2.2s",
    animationIterationCount: "infinite",
  },
  subtitle: { margin: 0, fontSize: 14, color: "#2A1719" },
  items: {
    display: "grid",
    gridTemplateColumns: { default: "repeat(auto-fit, minmax(150px, 1fr))", [PHONE]: "repeat(auto-fit, minmax(128px, 1fr))" },
    gap: { default: 20, [PHONE]: 12 },
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  item: {
    display: "grid",
    alignContent: "start",
    gap: 8,
    minWidth: 0,
    padding: 16,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,.38)",
  },
  name: { position: "relative", display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 500, minWidth: 0 },
  dot: { width: 10, height: 10, boxSizing: "border-box", borderRadius: 999, flexShrink: 0 },
  positive: { backgroundColor: "#1E1214" },
  warning: { borderWidth: 2, borderStyle: "solid", borderColor: "#1E1214", backgroundColor: "transparent" },
  critical: { backgroundColor: "#FFFFFF", borderWidth: 2.5, borderStyle: "solid", borderColor: "#1E1214" },
  neutral: { backgroundColor: "rgba(255,255,255,.55)" },
  figure: { display: "flex", alignItems: "baseline", gap: 6, minWidth: 0, flexWrap: "wrap" },
  num: { fontSize: { default: 56, [PHONE]: 38 }, fontWeight: 250, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  unit: { fontSize: 13, color: "#2A1719" },
  gauge: { position: "relative", width: "100%", maxWidth: 200, marginInline: "auto" },
  gaugeSvg: { display: "block", width: "100%", height: "auto", overflow: "visible" },
  gaugeEnd: { fill: "#2A1719", fontSize: 12, fontFamily: "inherit" },
  gaugeCenter: { position: "absolute", insetInline: 0, top: "30%", display: "grid", justifyItems: "center", gap: 2, textAlign: "center" },
  gaugeNum: { fontSize: { default: 44, [PHONE]: 34 }, fontWeight: 250, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  trace: { display: "block", width: "100%", height: 26, overflow: "visible" },
  traceGap: { height: 26 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
