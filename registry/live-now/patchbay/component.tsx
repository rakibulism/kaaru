import * as stylex from "@stylexjs/stylex"

import type { LiveNowProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * A deep violet tile with a soft glow in the far corner: the first number giant and thin, the others
 * as a row of facts, then the first number's recent trace in white.
 */
export function LiveNow({ title, subtitle, items }: LiveNowProps) {
  const [lead, ...rest] = items
  const cut = title.indexOf(" ")
  const first = cut < 0 ? title : title.slice(0, cut)
  const second = cut < 0 ? "" : title.slice(cut + 1)
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span>{first}</span>
          {second ? <span {...stylex.props(styles.muted)}> {second}</span> : null}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      {lead ? (
        <p {...stylex.props(styles.stat)}>
          <span {...stylex.props(styles.big)}>{lead.value}</span>
          <span {...stylex.props(styles.per)}>/{lead.unit ?? lead.label.toLowerCase()}</span>
        </p>
      ) : null}
      {rest.length ? (
        <dl {...stylex.props(styles.facts)}>
          {rest.map((it) => (
            <div key={it.id} {...stylex.props(styles.fact)}>
              <dt {...stylex.props(styles.dt)}>
                <span aria-hidden {...stylex.props(styles.dot, dots[it.tone ?? "neutral"])} />
                {it.label}
              </dt>
              <dd {...stylex.props(styles.num)}>
                {it.value}
                {it.unit ? <span {...stylex.props(styles.unit)}> {it.unit}</span> : null}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      {lead?.trend && lead.trend.length > 1 ? <Trace values={lead.trend} /> : null}
    </section>
  )
}

function Trace({ values }: { values: number[] }) {
  const W = 360
  const H = 44
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const x = (i: number) => (i / (values.length - 1)) * (W - 2) + 1
  const y = (v: number) => H - 1 - ((v - min) / span) * (H - 2)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden {...stylex.props(styles.trace)}>
      <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

const dots = stylex.create({
  positive: { backgroundColor: "#FFFFFF" },
  warning: { backgroundColor: "#FFF35E" },
  critical: { backgroundColor: "#F24C92" },
  neutral: { borderWidth: 1, borderStyle: "solid", borderColor: "rgba(255,255,255,.6)" },
})

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    boxSizing: "border-box",
    padding: { default: 24, [PHONE]: 20 },
    borderRadius: 22,
    overflow: "hidden",
    color: "#FFFFFF",
    fontFamily: "inherit",
    backgroundColor: "#8A47B3",
    backgroundImage: "radial-gradient(110% 80% at 100% 100%, #D283E3 0%, rgba(195,130,218,.5) 40%, rgba(138,71,179,0) 72%)",
  },
  head: { display: "grid", gap: 6 },
  title: { margin: 0, display: "grid", fontSize: { default: 22, [PHONE]: 21 }, fontWeight: 400, lineHeight: 1.08, letterSpacing: "-0.01em" },
  muted: { color: "#F3E6FA" },
  lede: { margin: 0, fontSize: 13, color: "#F3E6FA", lineHeight: 1.4 },
  stat: { margin: 0, display: "flex", alignItems: "baseline", gap: 6, minWidth: 0, flexWrap: "wrap" },
  big: { fontSize: { default: 76, [PHONE]: 64 }, fontWeight: 300, letterSpacing: "-0.04em", lineHeight: 0.95, fontVariantNumeric: "tabular-nums" },
  per: { fontSize: 14, color: "#F3E6FA" },
  facts: { margin: 0, display: "flex", flexWrap: "wrap", columnGap: 24, rowGap: 10, fontSize: 15 },
  fact: { display: "grid", gap: 2 },
  dt: { display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#F3E6FA" },
  dot: { width: 7, height: 7, boxSizing: "border-box", borderRadius: 999, flexShrink: 0 },
  num: { margin: 0, fontVariantNumeric: "tabular-nums", fontWeight: 400 },
  unit: { fontSize: 13, color: "#F3E6FA" },
  trace: { display: "block", width: "100%", height: 44, overflow: "visible" },
})
