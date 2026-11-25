import * as stylex from "@stylexjs/stylex"

import type { LiveItem, LiveNowProps } from "../_contract"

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
  const leadShare = lead?.limit && lead.limit.max > 0 ? Math.max(0, lead.limit.value / lead.limit.max) : null
  const capped = rest.filter((it) => it.limit && it.limit.max > 0)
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
        <div {...stylex.props(styles.top)}>
          <p {...stylex.props(styles.stat)}>
            <span {...stylex.props(styles.big)}>{lead.value}</span>
            <span {...stylex.props(styles.per)}>/{lead.unit ?? lead.label.toLowerCase()}</span>
          </p>
          {leadShare !== null && lead.limit ? (
            <Arc share={leadShare} label={`${lead.label}: ${lead.limit.value} of ${lead.limit.max}`} />
          ) : null}
        </div>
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
      {capped.map((it) => (
        <Capacity key={it.id} item={it} />
      ))}
    </section>
  )
}

/** The dashed arc from 7 o'clock round to 5 o'clock, solid up to the share in use, with a white dot there. */
function Arc({ share, label }: { share: number; label: string }) {
  const R = 46
  const C = 56
  const start = Math.PI * 0.75
  const sweep = Math.PI * 1.5
  const f = Math.min(share, 1)
  const pt = (t: number) => [C + R * Math.cos(start + sweep * t), C + R * Math.sin(start + sweep * t)] as const
  const [x0, y0] = pt(0)
  const [x1, y1] = pt(1)
  const [xs, ys] = pt(f)
  return (
    <svg width={112} height={104} viewBox="0 0 112 104" role="img" aria-label={label} {...stylex.props(styles.arc)}>
      <path d={`M${x0} ${y0} A${R} ${R} 0 1 1 ${x1} ${y1}`} fill="none" stroke="#FFFFFF" strokeWidth={1.5} strokeDasharray="2 5" strokeLinecap="round" opacity={0.7} />
      {f > 0 ? <path d={`M${x0} ${y0} A${R} ${R} 0 ${f * sweep > Math.PI ? 1 : 0} 1 ${xs} ${ys}`} fill="none" stroke="#FFFFFF" strokeWidth={1.5} /> : null}
      <circle cx={xs} cy={ys} r={5} fill="#FFFFFF" />
      <text x={C} y={C + 6} textAnchor="middle" {...stylex.props(styles.pct)}>
        {Math.round(share * 100)}%
      </text>
    </svg>
  )
}

/** A used-of-limit runway: a solid hairline up to the value, a small pink marker, then dots for what is left. */
function Capacity({ item }: { item: LiveItem }) {
  const limit = item.limit as NonNullable<LiveItem["limit"]>
  const pct = Math.max(0, Math.min(100, (limit.value / limit.max) * 100))
  return (
    <div {...stylex.props(styles.cap)}>
      <div {...stylex.props(styles.capRow)}>
        <span>{item.label}</span>
        <span {...stylex.props(styles.num)}>
          {limit.value} of {limit.max}
        </span>
      </div>
      <div
        role="meter"
        aria-label={`${item.label}: ${limit.value} of ${limit.max}`}
        aria-valuemin={0}
        aria-valuemax={limit.max}
        aria-valuenow={limit.value}
        {...stylex.props(styles.track)}
      >
        <span aria-hidden {...stylex.props(styles.rest)} />
        <span aria-hidden {...stylex.props(styles.bar, styles.w(`${pct}%`))} />
        <span aria-hidden {...stylex.props(styles.mark, styles.at("80%"))} />
        <span aria-hidden {...stylex.props(styles.knob, styles.at(`${pct}%`))} />
      </div>
    </div>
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
  top: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minWidth: 0 },
  arc: { flexShrink: 0, overflow: "visible" },
  pct: { fill: "#FFFFFF", fontSize: 15, fontWeight: 400, fontFamily: "inherit" },
  cap: { display: "grid", gap: 10 },
  capRow: { display: "flex", justifyContent: "space-between", gap: 12, fontSize: 13, color: "#F3E6FA" },
  track: { position: "relative", height: 10, minWidth: 40 },
  rest: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 4,
    height: 2,
    color: "rgba(255,255,255,.55)",
    backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1.2px)",
    backgroundSize: "6px 2px",
    backgroundRepeat: "repeat-x",
  },
  bar: { position: "absolute", left: 0, top: 4, height: 2, borderRadius: 999, backgroundColor: "#FFFFFF" },
  mark: { position: "absolute", top: 1, width: 1, height: 8, backgroundColor: "rgba(255,255,255,.55)" },
  knob: { position: "absolute", top: 2, width: 6, height: 6, marginLeft: -3, borderRadius: 999, backgroundColor: "#FFE2F0" },
  w: (w: string) => ({ width: w }),
  at: (l: string) => ({ left: l }),
  trace: { display: "block", width: "100%", height: 44, overflow: "visible" },
})
