import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps } from "../_contract"

const TONES = ["#0A0A0A", "#F1F42B", "#8E8E87", "#CFCFC9", "#45461A", "#E3E3DE"]
const int = new Intl.NumberFormat("en-US")
const PHONE = "@media (max-width: 860px)"

/** An ink-and-yellow ring with a thin center figure, then the parts as dotted rows with square swatches. */
export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const total = segments.reduce((a, b) => a + b.value, 0) || 1
  const r = 15.915
  let offset = 25
  const pct = (v: number) => (v / total) * 100
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.split)}>
        <div {...stylex.props(styles.ring)}>
          <svg width={148} height={148} viewBox="0 0 42 42" role="img" aria-label={`${title}: ${segments.map((x) => `${x.label} ${Math.round(pct(x.value))}%`).join(", ")}`}>
            <circle cx="21" cy="21" r={r} fill="none" stroke="#E3E3DE" strokeWidth={5} />
            {segments.map((sl, i) => {
              const p = pct(sl.value)
              const el = <circle key={sl.label} cx="21" cy="21" r={r} fill="none" stroke={TONES[i % TONES.length]} strokeWidth={5} strokeDasharray={`${p} ${100 - p}`} strokeDashoffset={offset} />
              offset -= p
              return el
            })}
          </svg>
          <div aria-hidden {...stylex.props(styles.center)}>
            <span {...stylex.props(styles.centerValue)}>{centerValue}</span>
            <span {...stylex.props(styles.centerLabel)}>{centerLabel}</span>
          </div>
        </div>
        <ul {...stylex.props(styles.legend)}>
          {segments.map((sl, i) => (
            <li key={sl.label} {...stylex.props(styles.item)}>
              <span aria-hidden {...stylex.props(styles.sw)} style={{ backgroundColor: TONES[i % TONES.length] }} />
              <span {...stylex.props(styles.name)}>{sl.label}</span>
              <span {...stylex.props(styles.num)}>{int.format(sl.value)}</span>
              <span {...stylex.props(styles.share)}>{`${pct(sl.value).toFixed(pct(sl.value) < 10 ? 1 : 0)}%`}</span>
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
  split: { display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" },
  ring: { position: "relative", width: 148, height: 148, flexShrink: 0 },
  center: { position: "absolute", inset: 0, display: "grid", placeContent: "center", justifyItems: "center", gap: 2 },
  centerValue: { fontSize: 24, fontWeight: 300, letterSpacing: "-0.035em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  centerLabel: { fontSize: 12, color: "#62625C" },
  legend: { listStyle: "none", margin: 0, padding: 0, display: "grid", flexGrow: 1, flexBasis: 220, minWidth: 0 },
  item: {
    display: "grid",
    gridTemplateColumns: "12px minmax(0, 1fr) auto 52px",
    alignItems: "center",
    gap: 10,
    minHeight: 36,
    fontSize: 14,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "dotted",
    borderTopColor: "#DCDCD7",
  },
  sw: { boxSizing: "border-box", width: 12, height: 12, borderRadius: 3, borderWidth: 1, borderStyle: "solid", borderColor: "#0A0A0A" },
  name: { color: "#62625C", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  num: { fontVariantNumeric: "tabular-nums", textAlign: "right" },
  share: { fontVariantNumeric: "tabular-nums", textAlign: "right", color: "#62625C" },
})
