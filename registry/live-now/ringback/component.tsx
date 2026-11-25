import * as stylex from "@stylexjs/stylex"

import type { LiveItem, LiveNowProps } from "../_contract"

type Tone = NonNullable<LiveItem["tone"]>
const TONE_WORD: Record<Tone, string> = { positive: "On track", warning: "Watch", critical: "Needs action", neutral: "" }

/** The black live card: a pulsing lime dot in the title, then dark tiles with big light figures. */
export function LiveNow({ title, subtitle, items }: LiveNowProps) {
  return (
    <section {...stylex.props(styles.wrap)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.h2)}>
          <span aria-hidden {...stylex.props(styles.pulse)} />
          {title}
        </h2>
        <p {...stylex.props(styles.note)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.grid)}>
        {items.map((it) => {
          const tone: Tone = it.tone ?? "neutral"
          return (
            <li key={it.id} {...stylex.props(styles.card)}>
              <span {...stylex.props(styles.label)}>
                <span aria-hidden {...stylex.props(styles.dot, styles[tone])} />
                {it.label}
                {TONE_WORD[tone] ? <span {...stylex.props(styles.sr)}>, {TONE_WORD[tone]}</span> : null}
              </span>
              <span {...stylex.props(styles.value)}>
                {it.value}
                {it.unit ? <span {...stylex.props(styles.unit)}>{it.unit}</span> : null}
              </span>
              {it.trend && it.trend.length > 1 ? <Trace values={it.trend} /> : null}
              {it.limit && it.limit.max > 0 ? <Meter label={it.label} limit={it.limit} /> : null}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** Used of a limit as a row of 30 short pill dashes, filled in lime up to the share. */
function Meter({ label, limit }: { label: string; limit: NonNullable<LiveItem["limit"]> }) {
  const count = 30
  const filled = Math.round(Math.max(0, Math.min(1, limit.value / limit.max)) * count)
  return (
    <div
      role="meter"
      aria-label={`${label}: ${limit.value} of ${limit.max}`}
      aria-valuemin={0}
      aria-valuemax={limit.max}
      aria-valuenow={limit.value}
      {...stylex.props(styles.meter)}
    >
      {Array.from({ length: count }, (_, i) => (
        <span key={i} aria-hidden {...stylex.props(styles.dash, i < filled && styles.dashOn)} />
      ))}
    </div>
  )
}

function Trace({ values }: { values: number[] }) {
  const w = 120
  const h = 22
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const x = (i: number) => (i / (values.length - 1)) * (w - 2) + 1
  const y = (v: number) => h - 1 - ((v - min) / span) * (h - 2)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden {...stylex.props(styles.trace)}>
      <path d={d} fill="none" stroke="#C3FF00" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

const pulse = stylex.keyframes({ "0%": { opacity: 1 }, "50%": { opacity: 0.35 }, "100%": { opacity: 1 } })

const styles = stylex.create({
  wrap: {
    display: "grid",
    gap: 16,
    padding: 22,
    minWidth: 0,
    borderRadius: 28,
    backgroundColor: "#0B0C0D",
    color: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#1A1C1E",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  h2: { margin: 0, display: "inline-flex", alignItems: "center", gap: 10, fontSize: 18, fontWeight: 400 },
  pulse: {
    width: 9,
    height: 9,
    borderRadius: 999,
    backgroundColor: "#C3FF00",
    animationName: { default: pulse, "@media (prefers-reduced-motion: reduce)": "none" },
    animationDuration: "2s",
    animationIterationCount: "infinite",
  },
  note: { margin: 0, fontSize: 12, color: "#9AA0A6" },
  grid: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))",
    gap: 8,
  },
  card: {
    display: "grid",
    alignContent: "start",
    gap: 8,
    minWidth: 0,
    padding: { default: 18, "@media (max-width: 520px)": 14 },
    backgroundColor: "#16181A",
    borderRadius: 20,
  },
  label: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, color: "#9AA0A6" },
  dot: { width: 8, height: 8, borderRadius: 999, flexShrink: 0 },
  positive: { backgroundColor: "#C3FF00" },
  critical: { backgroundColor: "#FF6A45" },
  warning: { borderWidth: 1.5, borderStyle: "solid", borderColor: "#FF6A45" },
  neutral: { borderWidth: 1.5, borderStyle: "solid", borderColor: "#5E646A" },
  value: { display: "inline-flex", alignItems: "baseline", gap: 6, fontSize: { default: 40, "@media (max-width: 520px)": 32 }, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  unit: { fontSize: 13, letterSpacing: 0, color: "#9AA0A6" },
  trace: { display: "block", width: "100%", height: 22, overflow: "visible" },
  meter: { display: "grid", gridTemplateColumns: "repeat(30, minmax(0, 1fr))", columnGap: 3, alignItems: "center", minHeight: 10, width: "100%" },
  dash: { height: 4, borderRadius: 999, backgroundColor: "#2E3134" },
  dashOn: { backgroundColor: "#C3FF00" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
