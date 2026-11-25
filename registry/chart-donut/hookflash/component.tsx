import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps, DonutSegment } from "../_contract"

const TONES = ["#1E1214", "#C8312A", "#FFB36B"] as const
const PHONE = "@media (max-width: 860px)"

/** The donut shows at most three slices; the rest fold into "Other". The legend still lists every part. */
function topThree(items: DonutSegment[]): DonutSegment[] {
  const sorted = [...items].sort((a, b) => b.value - a.value)
  if (sorted.length <= 3) return sorted
  const rest = sorted.slice(2).reduce((n, x) => n + x.value, 0)
  return [...sorted.slice(0, 2), { label: "Other", value: rest }]
}

/**
 * A frosted glass card with a thin ring donut (burnt ink, ember red, apricot) and its legend beside
 * it: every part with a round swatch, its name in muted text and its count in tabular figures.
 */
export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const slices = topThree(segments)
  const total = slices.reduce((a, b) => a + b.value, 0) || 1
  const toneOf = (label: string) => {
    const i = slices.findIndex((x) => x.label === label)
    return i === -1 ? TONES[2] : TONES[i]
  }
  const r = 15.915
  let offset = 25
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.split)}>
        <div {...stylex.props(styles.donut)}>
          <svg
            width={132}
            height={132}
            viewBox="0 0 42 42"
            role="img"
            aria-label={`${title}: ${slices.map((x) => `${x.label} ${Math.round((x.value / total) * 100)}%`).join(", ")}`}
          >
            <circle cx="21" cy="21" r={r} fill="none" stroke="rgba(90,40,30,.1)" strokeWidth={3.2} />
            {slices.map((sl, i) => {
              const pct = (sl.value / total) * 100
              const el = (
                <circle
                  key={sl.label}
                  cx="21"
                  cy="21"
                  r={r}
                  fill="none"
                  stroke={TONES[i % TONES.length]}
                  strokeWidth={3.2}
                  strokeDasharray={`${pct} ${100 - pct}`}
                  strokeDashoffset={offset}
                />
              )
              offset -= pct
              return el
            })}
          </svg>
          <span {...stylex.props(styles.center)}>
            <span {...stylex.props(styles.centerValue)}>{centerValue}</span>
            <span {...stylex.props(styles.centerLabel)}>{centerLabel}</span>
          </span>
        </div>
        <ul {...stylex.props(styles.legend)}>
          {[...segments]
            .sort((a, b) => b.value - a.value)
            .map((x) => (
              <li key={x.label} {...stylex.props(styles.item, x.value === 0 && styles.zero)}>
                <span aria-hidden {...stylex.props(styles.sw, styles.tone(toneOf(x.label)))} />
                <span {...stylex.props(styles.name)}>{x.label}</span>
                <span {...stylex.props(styles.val)}>{x.value.toLocaleString("en-US")}</span>
              </li>
            ))}
        </ul>
      </div>
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    borderRadius: { default: 28, [PHONE]: 24 },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.6)",
    backgroundColor: "rgba(255,255,255,.5)",
    backdropFilter: "blur(28px) saturate(150%)",
    WebkitBackdropFilter: "blur(28px) saturate(150%)",
    color: "#1E1214",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3, minWidth: 0 },
  title: { margin: 0, fontSize: 19, fontWeight: 500, letterSpacing: "-0.005em", lineHeight: 1.25 },
  subtitle: { margin: 0, fontSize: 14, color: "#5E4A4C" },
  split: { display: "flex", alignItems: "center", gap: 22, flexWrap: "wrap" },
  donut: { position: "relative", width: 132, height: 132, flexShrink: 0 },
  center: { position: "absolute", inset: 0, display: "grid", placeContent: "center", justifyItems: "center", gap: 2, textAlign: "center" },
  centerValue: { fontSize: 24, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  centerLabel: { fontSize: 12, color: "#5E4A4C" },
  legend: { display: "grid", gap: 6, flexGrow: 1, flexBasis: 160, maxWidth: 420, minWidth: 0, margin: 0, padding: 0, listStyle: "none" },
  item: { display: "flex", alignItems: "center", gap: 8, minHeight: 28, fontSize: 14 },
  zero: { opacity: 0.5 },
  sw: { width: 10, height: 10, borderRadius: 999, flexShrink: 0 },
  tone: (c: string) => ({ backgroundColor: c }),
  name: { flexGrow: 1, color: "#5E4A4C", minWidth: 0 },
  val: { fontVariantNumeric: "tabular-nums", fontWeight: 500 },
})
