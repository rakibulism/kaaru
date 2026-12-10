import * as stylex from "@stylexjs/stylex"

import type { LiveItem, LiveNowProps } from "../_contract"

const TONE_WORD: Record<NonNullable<LiveItem["tone"]>, string> = {
  critical: "needs action now",
  warning: "needs a look soon",
  positive: "on track",
  neutral: "",
}

/** Recent values as a thin blue line with the latest point as a dot. */
function Trace({ values }: { values: number[] }) {
  if (values.length < 2) return null
  const w = 72
  const h = 22
  const min = Math.min(...values)
  const span = Math.max(...values) - min || 1
  const pts = values.map((v, i) => [(i / (values.length - 1)) * (w - 4) + 2, h - 3 - ((v - min) / span) * (h - 6)])
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ")
  const last = pts[pts.length - 1]
  return (
    <svg aria-hidden viewBox={`0 0 ${w} ${h}`} width={w} height={h} {...stylex.props(s.trace)}>
      <path d={d} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={last[0]} cy={last[1]} r={2.4} fill="currentColor" />
    </svg>
  )
}

/**
 * White figure tiles on a soft blue tray. Each tile: caption, a firm number, then a thin
 * meter against its limit or a short trace. State is never green, amber or red: something that needs
 * action now wears fine hatching, something to watch a light blue tint.
 */
export function LiveNow({ title, subtitle, items }: LiveNowProps) {
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.title)}>{title}</h2>
        <p {...stylex.props(s.subtitle)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(s.tray)}>
        {items.map((it) => {
          const pct = it.limit ? Math.max(0, Math.min(1, it.limit.value / (it.limit.max || 1))) * 100 : 0
          const word = it.tone ? TONE_WORD[it.tone] : ""
          return (
            <li key={it.id} {...stylex.props(s.tile, it.tone === "critical" && s.tileOver, it.tone === "warning" && s.tileSoon)}>
              <span {...stylex.props(s.label)}>
                {it.label}
                {word ? <span {...stylex.props(s.sr)}>, {word}</span> : null}
              </span>
              <span {...stylex.props(s.value, it.tone === "critical" && s.valueOver)}>
                {it.value}
                {it.unit ? <span {...stylex.props(s.unit)}>{it.unit}</span> : null}
              </span>
              {it.limit ? (
                <span
                  role="meter"
                  aria-label={`${it.label}: ${it.limit.value} of ${it.limit.max}`}
                  aria-valuenow={it.limit.value}
                  aria-valuemin={0}
                  aria-valuemax={it.limit.max}
                  {...stylex.props(s.meter)}
                >
                  <span {...stylex.props(s.fill, it.tone === "critical" && s.fillOver)} style={{ width: `${pct}%` }} />
                </span>
              ) : it.trend?.length ? (
                <Trace values={it.trend} />
              ) : (
                <span aria-hidden {...stylex.props(s.spacer)} />
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    boxSizing: "border-box",
    minWidth: 0,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.075)",
    backgroundColor: "#FFFFFF",
    color: "#2A3342",
    fontFamily: "inherit",
  },
  head: { display: "flex", flexDirection: "column", gap: 2, paddingTop: 18, paddingInline: 20, paddingBottom: 14 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, color: "#2A3342", letterSpacing: "-0.01em", lineHeight: 1.3 },
  subtitle: { margin: 0, fontSize: 12.5, color: "#6E7480", lineHeight: 1.4 },
  // The soft blue tray that holds white figure tiles, as in a KPI row.
  tray: {
    listStyle: "none",
    margin: 0,
    marginInline: { default: 8, "@media (max-width: 767px)": 6 },
    marginBottom: { default: 8, "@media (max-width: 767px)": 6 },
    padding: { default: 8, "@media (max-width: 767px)": 6 },
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 148px), 1fr))",
    gap: 8,
    borderRadius: 14,
    backgroundColor: "#F5F7FA",
  },
  tile: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    minWidth: 0,
    paddingBlock: 14,
    paddingInline: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.075)",
    backgroundColor: "#FFFFFF",
  },
  tileOver: {
    backgroundImage: "repeating-linear-gradient(135deg, rgba(29,81,141,0.06) 0 1px, transparent 1px 7px)",
  },
  tileSoon: { backgroundColor: "#EAF2FE" },
  label: { fontSize: 12.5, fontWeight: 500, color: "#5E6673", lineHeight: 1.3 },
  value: {
    display: "inline-flex",
    alignItems: "baseline",
    gap: 4,
    marginTop: 2,
    fontSize: { default: 28, "@media (max-width: 767px)": 24 },
    fontWeight: 500,
    letterSpacing: "-0.025em",
    lineHeight: 1.1,
    fontVariantNumeric: "tabular-nums",
    color: "#2A3342",
  },
  valueOver: { fontWeight: 500 },
  unit: { fontSize: 13, fontWeight: 400, color: "#6E7480", letterSpacing: 0 },
  meter: { position: "relative", display: "block", height: 6, marginTop: 8, borderRadius: 999, backgroundColor: "#EFEFF1", overflow: "hidden" },
  fill: { position: "absolute", insetBlock: 0, insetInlineStart: 0, borderRadius: 999, backgroundColor: "#3284F6" },
  fillOver: { backgroundColor: "#1D518D" },
  trace: { display: "block", marginTop: 2, color: "#3284F6", overflow: "visible" },
  spacer: { display: "block", height: 6, marginTop: 8 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
