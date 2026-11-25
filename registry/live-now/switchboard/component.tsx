import { useId } from "react"
import * as stylex from "@stylexjs/stylex"

import type { LiveItem, LiveNowProps } from "../_contract"

type Tone = NonNullable<LiveItem["tone"]>

export function LiveNow({ title, subtitle, items }: LiveNowProps) {
  const id = useId()
  return (
    <section aria-labelledby={id} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titleRow)}>
          <h2 id={id} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <span {...stylex.props(styles.chip)}>
            <span aria-hidden {...stylex.props(styles.chipDot)} />
            Live
          </span>
        </div>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.grid)}>
        {items.map((it) => {
          const tone: Tone = it.tone ?? "neutral"
          return (
            <li key={it.id} {...stylex.props(styles.tile)}>
              <span {...stylex.props(styles.labelRow)}>
                <span aria-hidden {...stylex.props(styles.lamp, LAMP[tone])} />
                <span {...stylex.props(styles.label)}>{it.label}</span>
              </span>
              {it.limit && it.limit.max > 0 ? (
                <span {...stylex.props(styles.timerRow)}>
                  <Ring label={it.label} limit={it.limit} tone={tone} />
                  <span {...stylex.props(styles.value, tone === "critical" && styles.hot)}>
                    {it.value}
                    {it.unit ? <span {...stylex.props(styles.suffix)}> {it.unit}</span> : null}
                  </span>
                </span>
              ) : (
                <span {...stylex.props(styles.value, tone === "critical" && styles.hot)}>
                  {it.value}
                  {it.unit ? <span {...stylex.props(styles.suffix)}> {it.unit}</span> : null}
                </span>
              )}
              {it.trend && it.trend.length ? <Lane values={it.trend} tone={tone} /> : <span aria-hidden {...stylex.props(styles.laneEmpty)} />}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** Used of a limit as the console's timer ring: a faint track that fills toward the max in the tone color. */
function Ring({ label, limit, tone }: { label: string; limit: NonNullable<LiveItem["limit"]>; tone: Tone }) {
  const share = Math.max(0, Math.min(1, limit.value / limit.max))
  return (
    <svg
      viewBox="0 0 44 44"
      width="52"
      height="52"
      role="img"
      aria-label={`${label}: ${limit.value} of ${limit.max}`}
      {...stylex.props(styles.ring)}
    >
      <circle cx="22" cy="22" r="18" {...stylex.props(styles.ringTrack)} />
      <circle cx="22" cy="22" r="18" strokeDasharray={`${share * 113} 113`} {...stylex.props(styles.ringFill, RING[tone])} />
    </svg>
  )
}

function Lane({ values, tone }: { values: number[]; tone: Tone }) {
  const max = Math.max(...values, 1)
  const last = values.length - 1
  return (
    <span aria-hidden {...stylex.props(styles.lane)}>
      {values.map((v, i) => (
        <span key={i} {...stylex.props(styles.bar, BAR[tone], styles.h(Math.max(10, (v / max) * 100)), i === last && styles.barNow)} />
      ))}
      <span {...stylex.props(styles.laneLine)} />
    </span>
  )
}

const breathe = stylex.keyframes({ "0%, 100%": { opacity: 1 }, "50%": { opacity: 0.45 } })
const pulse = stylex.keyframes({ "0%, 100%": { opacity: 1 }, "50%": { opacity: 0.35 } })

const styles = stylex.create({
  card: {
    display: "grid",
    gap: 14,
    padding: 20,
    minWidth: 0,
    backgroundColor: "#1B2224",
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.06)",
    color: "#F2F4F3",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  titleRow: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" },
  title: { margin: 0, fontSize: 16, fontWeight: 400 },
  lede: { margin: 0, fontSize: 12, color: "#99A8A3" },
  chip: { display: "inline-flex", alignItems: "center", gap: 6, height: 24, paddingInline: 10, borderRadius: 999, fontSize: 12, backgroundColor: "#1D3E2E", color: "#3DDC68" },
  chipDot: { width: 6, height: 6, borderRadius: 999, backgroundColor: "currentColor", animationName: pulse, animationDuration: "2s", animationIterationCount: "infinite" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: 12,
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  tile: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    minWidth: 0,
    padding: 16,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.045)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderTopColor: "rgba(255,255,255,0.07)",
  },
  labelRow: { display: "flex", alignItems: "center", gap: 6 },
  label: { fontSize: 13, color: "#99A8A3" },
  lamp: { width: 8, height: 8, flexShrink: 0, borderRadius: 999 },
  lampGood: { backgroundColor: "#3DDC68" },
  lampWarn: { backgroundColor: "#F2B45A" },
  lampBad: { backgroundColor: "#E65753" },
  lampInfo: { backgroundColor: "#7CC4CC" },
  value: { fontSize: 34, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  hot: { color: "#FF7A72" },
  suffix: { fontSize: 15, color: "#99A8A3", letterSpacing: 0 },
  lane: { position: "relative", display: "flex", alignItems: "flex-end", gap: 4, height: 40, marginTop: "auto", paddingBottom: 1 },
  laneEmpty: { height: 40, marginTop: "auto", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "rgba(255,255,255,0.08)" },
  laneLine: { position: "absolute", left: 0, right: 0, bottom: 0, height: 1, backgroundColor: "rgba(255,255,255,0.08)" },
  bar: { flexGrow: 1, maxWidth: 22, minWidth: 4, borderRadius: "6px 6px 2px 2px", transitionProperty: "height", transitionDuration: "900ms" },
  barGood: { backgroundImage: "linear-gradient(180deg, #4FBF8F, rgba(79,191,143,0.25))" },
  barWarn: { backgroundImage: "linear-gradient(180deg, #F2B45A, rgba(242,180,90,0.25))" },
  barBad: { backgroundImage: "linear-gradient(180deg, #E65753, rgba(230,87,83,0.25))" },
  barInfo: { backgroundImage: "linear-gradient(180deg, #7CC4CC, rgba(124,196,204,0.25))" },
  barNow: { animationName: breathe, animationDuration: "1.6s", animationIterationCount: "infinite" },
  h: (pct: number) => ({ height: `${pct}%` }),
  timerRow: { display: "flex", alignItems: "center", gap: 10, minWidth: 0, flexWrap: "wrap" },
  ring: { flexShrink: 0, transform: "rotate(-90deg)" },
  ringTrack: { fill: "none", stroke: "rgba(255,255,255,0.08)", strokeWidth: 4 },
  ringFill: { fill: "none", strokeWidth: 4, strokeLinecap: "round", transitionProperty: "stroke-dasharray", transitionDuration: "900ms" },
  ringGood: { stroke: "#3DDC68" },
  ringWarn: { stroke: "#F2B45A" },
  ringBad: { stroke: "#E65753" },
  ringInfo: { stroke: "#7CC4CC" },
})

const LAMP: Record<Tone, stylex.StyleXStyles> = { positive: styles.lampGood, warning: styles.lampWarn, critical: styles.lampBad, neutral: styles.lampInfo }
const RING: Record<Tone, stylex.StyleXStyles> = { positive: styles.ringGood, warning: styles.ringWarn, critical: styles.ringBad, neutral: styles.ringInfo }
const BAR: Record<Tone, stylex.StyleXStyles> = { positive: styles.barGood, warning: styles.barWarn, critical: styles.barBad, neutral: styles.barInfo }
