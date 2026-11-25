import * as stylex from "@stylexjs/stylex"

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
      <span {...stylex.props(styles.figure)}>
        <span {...stylex.props(styles.num)}>{item.value}</span>
        {item.unit ? <span {...stylex.props(styles.unit)}>{item.unit}</span> : null}
      </span>
      {item.trend && item.trend.length > 1 ? <Trace values={item.trend} /> : <span aria-hidden {...stylex.props(styles.traceGap)} />}
    </li>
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
  trace: { display: "block", width: "100%", height: 26, overflow: "visible" },
  traceGap: { height: 26 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
