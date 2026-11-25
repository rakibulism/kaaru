import * as stylex from "@stylexjs/stylex"

import type { LiveItem, LiveNowProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** A white card of field tiles: muted label, a thin figure, a square state tag and a hairline trace. */
export function LiveNow({ title, subtitle, items }: LiveNowProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.grid)}>
        {items.map((it) => (
          <Stat key={it.id} item={it} />
        ))}
      </ul>
    </section>
  )
}

function Stat({ item }: { item: LiveItem }) {
  const tone = item.tone ?? "neutral"
  const m = /^([^\d-]*)(-?[\d.,:]+)(.*)$/.exec(item.value)
  const pre = m ? m[1] : ""
  const num = m ? m[2] : item.value
  const post = m ? m[3].trim() : ""
  return (
    <li {...stylex.props(styles.stat)}>
      <div {...stylex.props(styles.top)}>
        <span {...stylex.props(styles.label)}>{item.label}</span>
        <span aria-hidden {...stylex.props(styles.tag, TAG[tone])} />
      </div>
      <p {...stylex.props(styles.figRow)}>
        <span {...stylex.props(styles.fig)}>
          {pre ? <span {...stylex.props(styles.small)}>{pre}</span> : null}
          {num}
          {post ? <span {...stylex.props(styles.small, styles.after)}>{post}</span> : null}
        </span>
        {item.unit ? <span {...stylex.props(styles.unit)}>{item.unit}</span> : null}
      </p>
      {item.trend && item.trend.length > 1 ? <Trace values={item.trend} /> : <span aria-hidden {...stylex.props(styles.base)} />}
    </li>
  )
}

/** Hairline trend scaled to the tile, ending on a yellow dot. Decorative; the figure is in text. */
function Trace({ values }: { values: number[] }) {
  const W = 100
  const H = 28
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const x = (i: number) => (i / (values.length - 1)) * (W - 4) + 2
  const y = (v: number) => H - 4 - ((v - min) / span) * (H - 8)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  const last = values.length - 1
  return (
    <span aria-hidden {...stylex.props(styles.trace)}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" {...stylex.props(styles.svg)}>
        <line x1={0} x2={W} y1={H - 1} y2={H - 1} stroke="#DCDCD7" strokeWidth={1} strokeDasharray="1 3" vectorEffect="non-scaling-stroke" />
        <path d={d} fill="none" stroke="#0A0A0A" strokeWidth={1.25} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <span {...stylex.props(styles.dot)} style={{ left: `${x(last)}%`, top: `${(y(values[last]) / H) * 100}%` }} />
    </span>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: { default: 20, [PHONE]: 16 },
    width: "100%",
    minWidth: 0,
    padding: { default: 24, [PHONE]: 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3 },
  title: { margin: 0, fontSize: { default: 18, [PHONE]: 17 }, fontWeight: 400, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#62625C" },
  grid: { listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 8 },
  stat: { display: "grid", gap: 10, minWidth: 0, padding: 16, borderRadius: 14, backgroundColor: "#F4F4F1" },
  top: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 },
  label: { fontSize: 13, color: "#62625C", minWidth: 0 },
  tag: { boxSizing: "border-box", width: 10, height: 10, flexShrink: 0, borderRadius: 2, borderWidth: 1, borderStyle: "solid", borderColor: "#0A0A0A" },
  positive: { backgroundColor: "#F1F42B" },
  warning: { backgroundImage: "repeating-linear-gradient(90deg, #0A0A0A 0 1px, transparent 1px 3px)", backgroundColor: "#FFFFFF" },
  critical: { backgroundColor: "#0A0A0A" },
  neutral: { backgroundColor: "#CFCFC9", borderColor: "#CFCFC9" },
  figRow: { margin: 0, display: "flex", alignItems: "baseline", gap: 6, flexWrap: "wrap" },
  fig: { display: "inline-flex", alignItems: "flex-start", fontSize: 30, fontWeight: 300, letterSpacing: "-0.035em", lineHeight: 1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  small: { fontSize: "0.46em", fontWeight: 400, letterSpacing: 0, lineHeight: 1, marginTop: "0.12em", marginRight: "0.06em" },
  after: { marginRight: 0, marginLeft: "0.08em" },
  unit: { fontSize: 13, color: "#62625C" },
  trace: { position: "relative", display: "block", height: 28 },
  svg: { display: "block", width: "100%", height: "100%", overflow: "visible" },
  dot: { position: "absolute", width: 7, height: 7, marginLeft: -3.5, marginTop: -3.5, borderRadius: 999, backgroundColor: "#F1F42B", outlineWidth: 1, outlineStyle: "solid", outlineColor: "#0A0A0A" },
  base: { display: "block", height: 28, borderBottomWidth: 1, borderBottomStyle: "dotted", borderBottomColor: "#DCDCD7", boxSizing: "border-box" },
})

const TAG = { positive: styles.positive, warning: styles.warning, critical: styles.critical, neutral: styles.neutral }
