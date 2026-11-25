import * as stylex from "@stylexjs/stylex"

import type { LiveItem, LiveNowProps } from "../_contract"

/** A white trace with the last point as a lime "now" dot. */
function Spark({ values, width, height }: { values: number[]; width: number; height: number }) {
  if (values.length < 2) return null
  const min = Math.min(...values)
  const span = Math.max(...values) - min || 1
  const x = (i: number) => (i / (values.length - 1)) * (width - 8) + 4
  const y = (v: number) => height - 4 - ((v - min) / span) * (height - 8)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  const last = values.length - 1
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden {...stylex.props(s.spark)}>
      <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(last)} cy={y(values[last])} r={3.5} fill="#90FF00" stroke="#0B0B0F" strokeWidth={1.25} />
    </svg>
  )
}

/** Usage against a limit: a white bar on a faint track, with a notch at 80%. */
function Meter({ label, limit, wide }: { label: string; limit: NonNullable<LiveItem["limit"]>; wide?: boolean }) {
  if (!(limit.max > 0)) return null
  const pct = Math.max(0, Math.min(100, (limit.value / limit.max) * 100))
  return (
    <div
      role="meter"
      aria-label={`${label}: ${limit.value} of ${limit.max}`}
      aria-valuemin={0}
      aria-valuemax={limit.max}
      aria-valuenow={limit.value}
      {...stylex.props(s.track, wide && s.trackHero)}
    >
      <span {...stylex.props(s.bar, s.w(`${pct}%`))} />
      <span aria-hidden {...stylex.props(s.mark)} />
    </div>
  )
}

/** Tone as a shape as well as a color: round lime, yellow ring, violet square. */
function ToneDot({ tone }: { tone?: LiveItem["tone"] }) {
  if (!tone || tone === "neutral") return null
  return <span aria-hidden {...stylex.props(s.tone, s[tone])} />
}

/**
 * A dark live strip: a pulsing lime dot by the title, the first number huge and thin in the middle with
 * its trace, and the rest in a row under a hairline.
 */
export function LiveNow({ title, subtitle, items }: LiveNowProps) {
  const [hero, ...rest] = items
  return (
    <section {...stylex.props(s.wrap)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.h2)}>
          <span aria-hidden {...stylex.props(s.pulse)} />
          {title}
        </h2>
        <p {...stylex.props(s.when)}>{subtitle}</p>
      </header>
      {hero ? (
        <div {...stylex.props(s.hero)}>
          <p {...stylex.props(s.big)}>
            <span {...stylex.props(s.sr)}>{hero.label}: </span>
            {hero.value}
          </p>
          <p {...stylex.props(s.caption)}>
            {hero.label}
            {hero.unit ? ` · ${hero.unit}` : ""}
          </p>
          {hero.trend?.length ? <Spark values={hero.trend} width={168} height={34} /> : null}
          {hero.limit ? <Meter label={hero.label} limit={hero.limit} wide /> : null}
        </div>
      ) : null}
      {rest.length ? (
        <ul {...stylex.props(s.stats)}>
          {rest.map((it) => (
            <li key={it.id} {...stylex.props(s.stat)}>
              <p {...stylex.props(s.label)}>
                <ToneDot tone={it.tone} />
                {it.label}
              </p>
              <p {...stylex.props(s.value)}>{it.value}</p>
              {it.limit ? <Meter label={it.label} limit={it.limit} /> : null}
              {it.unit ? <p {...stylex.props(s.sub)}>{it.unit}</p> : null}
              {it.trend?.length ? <Spark values={it.trend} width={84} height={22} /> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}

const beat = stylex.keyframes({ "0%": { opacity: 1, transform: "scale(1)" }, "50%": { opacity: 0.45, transform: "scale(.8)" }, "100%": { opacity: 1, transform: "scale(1)" } })

const s = stylex.create({
  wrap: {
    display: "grid",
    alignContent: "start",
    gap: 22,
    minWidth: 0,
    padding: "clamp(20px, 4vw, 32px)",
    borderRadius: 16,
    backgroundColor: "#0E1F28",
    color: "#FFFFFF",
    fontFamily: "inherit",
    lineHeight: 1.45,
  },
  head: { display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" },
  h2: { display: "inline-flex", alignItems: "center", gap: 10, margin: 0, fontSize: 18, fontWeight: 400 },
  pulse: {
    width: 10,
    height: 10,
    flexShrink: 0,
    borderRadius: 999,
    backgroundColor: "#90FF00",
    outlineWidth: 1.5,
    outlineStyle: "solid",
    outlineColor: "#0B0B0F",
    animationName: beat,
    animationDuration: "1.6s",
    animationIterationCount: "infinite",
    "@media (prefers-reduced-motion: reduce)": { animationName: "none" },
  },
  when: { margin: 0, fontSize: 14, color: "rgba(255,255,255,.8)" },
  hero: { display: "grid", justifyItems: "center", gap: 10, paddingBlock: 8, minWidth: 0 },
  big: {
    margin: 0,
    fontSize: "clamp(72px, 16vw, 128px)",
    fontWeight: 200,
    letterSpacing: "-0.05em",
    lineHeight: 0.9,
    fontVariantNumeric: "tabular-nums",
    maxWidth: "100%",
    overflowWrap: "anywhere",
    textAlign: "center",
  },
  caption: { margin: 0, fontSize: 15, color: "rgba(255,255,255,.8)", textAlign: "center" },
  spark: { display: "block", overflow: "visible", maxWidth: "100%" },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
    gap: 20,
    margin: 0,
    padding: 0,
    paddingTop: 18,
    listStyle: "none",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(255,255,255,.3)",
  },
  stat: { display: "grid", alignContent: "start", gap: 6, minWidth: 0 },
  label: { display: "inline-flex", alignItems: "center", gap: 6, margin: 0, fontSize: 14, color: "#FFFFFF" },
  value: { margin: 0, fontSize: 26, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.05, fontVariantNumeric: "tabular-nums" },
  sub: { margin: 0, fontSize: 13, color: "rgba(255,255,255,.8)" },
  track: { position: "relative", height: 6, minWidth: 0, borderRadius: 999, backgroundColor: "rgba(255,255,255,.16)", overflow: "hidden" },
  trackHero: { width: 168, maxWidth: "100%" },
  bar: { position: "absolute", insetBlock: 0, left: 0, borderRadius: 999, backgroundColor: "#FFFFFF" },
  w: (w: string) => ({ width: w }),
  mark: { position: "absolute", insetBlock: 0, left: "80%", width: 2, backgroundColor: "#0E1F28" },
  tone: { width: 7, height: 7, flexShrink: 0, borderRadius: 999 },
  positive: { backgroundColor: "#90FF00" },
  warning: { borderWidth: 1.5, borderStyle: "solid", borderColor: "#FFCB2E" },
  critical: { backgroundColor: "#C9A2F2", borderRadius: 1 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
