import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Activity01Icon } from "@hugeicons/core-free-icons"

import type { LiveItem, LiveNowProps } from "../_contract"

type Tone = NonNullable<LiveItem["tone"]>
const TICK: Record<Tone, string> = { positive: "#327341", warning: "#E08414", critical: "#F04452", neutral: "#0E1515" }

/**
 * A frosted teal pane with a pulse badge and the update cadence, holding near-white tiles:
 * label, a 32px live figure and its recent trend as hairline ticks, the latest tick in the tone color.
 */
export function LiveNow({ title, subtitle, items }: LiveNowProps) {
  return (
    <section {...stylex.props(s.glass)}>
      <header {...stylex.props(s.head)}>
        <span aria-hidden {...stylex.props(s.pulse)}>
          <HugeiconsIcon icon={Activity01Icon} size={16} strokeWidth={1.5} />
        </span>
        <div {...stylex.props(s.headText)}>
          <h2 {...stylex.props(s.h2)}>{title}</h2>
          <p {...stylex.props(s.when)}>{subtitle}</p>
        </div>
      </header>
      <ul {...stylex.props(s.grid)}>
        {items.map((m) => (
          <li key={m.id} {...stylex.props(s.tile)}>
            <p {...stylex.props(s.label)}>
              <span aria-hidden {...stylex.props(s.dot, s[m.tone ?? "neutral"])} />
              {m.label}
            </p>
            <div {...stylex.props(s.row)}>
              <p {...stylex.props(s.value)}>
                {m.value}
                {m.unit ? <span {...stylex.props(s.unit)}>{m.unit}</span> : null}
              </p>
              {m.trend && m.trend.length > 1 ? <Ticks values={m.trend} last={TICK[m.tone ?? "neutral"]} /> : null}
            </div>
            {m.limit && m.limit.max > 0 ? (
              <p {...stylex.props(s.peak)}>
                {Math.round((m.limit.value / m.limit.max) * 100)}% of {m.limit.max}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Ticks({ values, last }: { values: number[]; last: string }) {
  const W = 88
  const H = 30
  const min = Math.min(...values)
  const span = Math.max(...values) - min || 1
  const step = (W - 2) / (values.length - 1)
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden {...stylex.props(s.svg)}>
      {values.map((v, i) => {
        const h = 4 + ((v - min) / span) * (H - 4)
        const isLast = i === values.length - 1
        return <rect key={i} x={1 + i * step - 0.75} y={H - h} width={1.5} height={h} rx={0.75} fill={isLast ? last : "#B9C3C5"} />
      })}
    </svg>
  )
}

const s = stylex.create({
  glass: {
    display: "grid",
    gap: 14,
    minWidth: 0,
    padding: 10,
    paddingTop: 14,
    borderRadius: 24,
    backgroundColor: "#0D5A71",
    backgroundImage: "linear-gradient(160deg, #2A7489 0%, #135F76 38%, #0B5368 100%)",
    color: "#FFFFFF",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "flex", alignItems: "center", gap: 10, paddingInline: 10, minWidth: 0 },
  headText: { display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap", minWidth: 0 },
  pulse: { display: "inline-grid", placeItems: "center", width: 28, height: 28, flexShrink: 0, borderRadius: 999, backgroundColor: "#F9FAFA", color: "#F04452" },
  h2: { margin: 0, fontSize: 16, fontWeight: 500 },
  when: { margin: 0, fontSize: 13, color: "#D6EEF4" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
    gap: 8,
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  tile: {
    display: "grid",
    gap: 6,
    minWidth: 0,
    paddingBlock: 16,
    paddingInline: 18,
    borderRadius: 16,
    backgroundImage: "linear-gradient(135deg, rgba(255,255,255,.96), rgba(236,246,249,.9))",
    color: "#0E1515",
  },
  label: { display: "flex", alignItems: "center", gap: 8, margin: 0, fontSize: 14, color: "#556265" },
  dot: { width: 7, height: 7, flexShrink: 0 },
  positive: { borderRadius: 999, backgroundColor: "#327341" },
  warning: { borderRadius: 1, backgroundColor: "#E08414", transform: "rotate(45deg) scale(.9)" },
  critical: { borderRadius: 1, backgroundColor: "#F04452" },
  neutral: { borderRadius: 999, borderWidth: 1.5, borderStyle: "solid", borderColor: "#B9C3C5" },
  row: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 8, minWidth: 0 },
  value: { margin: 0, fontSize: 32, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.05, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  unit: { marginLeft: 6, fontSize: 13, letterSpacing: 0, color: "#556265" },
  peak: { margin: 0, fontSize: 12, color: "#556265", fontVariantNumeric: "tabular-nums" },
  svg: { display: "block", flexShrink: 1, minWidth: 0 },
})
