import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps } from "../_contract"

const TONES = ["#0A0A0A", "#76FB91", "#C9C9C9", "#E3E3E3", "#5A5A5A", "#B4B7C0"]
const int = new Intl.NumberFormat("en-US")

/** A thick ring in ink, mint and grays beside a legend that carries every number in text. */
export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const total = segments.reduce((a, b) => a + b.value, 0) || 1
  const r = 15.915
  let offset = 25
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.split)}>
        <svg
          width={132}
          height={132}
          viewBox="0 0 42 42"
          role="img"
          aria-label={`${title}: ${segments.map((x) => `${x.label} ${Math.round((x.value / total) * 100)}%`).join(", ")}`}
          {...stylex.props(styles.svg)}
        >
          <circle cx="21" cy="21" r={r} fill="none" stroke="#ECECEC" strokeWidth={5} />
          {segments.map((sl, i) => {
            const pct = (sl.value / total) * 100
            const el = (
              <circle
                key={sl.label}
                cx="21"
                cy="21"
                r={r}
                fill="none"
                stroke={TONES[i % TONES.length]}
                strokeWidth={5}
                strokeDasharray={`${pct} ${100 - pct}`}
                strokeDashoffset={offset}
              />
            )
            offset -= pct
            return el
          })}
          <text x="21" y="21.5" textAnchor="middle" {...stylex.props(styles.center)}>
            {centerValue}
          </text>
          <text x="21" y="26" textAnchor="middle" {...stylex.props(styles.centerLabel)}>
            {centerLabel}
          </text>
        </svg>
        <ul {...stylex.props(styles.legend)}>
          {segments.map((sl, i) => (
            <li key={sl.label} {...stylex.props(styles.item)}>
              <span aria-hidden {...stylex.props(styles.sw)} style={{ backgroundColor: TONES[i % TONES.length] }} />
              <span {...stylex.props(styles.name)}>{sl.label}</span>
              <span {...stylex.props(styles.val)}>
                {int.format(sl.value)}
                <span {...stylex.props(styles.note)}>{`${Math.round((sl.value / total) * 100)}%`}</span>
              </span>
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
    gap: 16,
    width: "100%",
    minWidth: 0,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 15, fontWeight: 400 },
  lede: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5A5A5A" },
  split: { display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" },
  svg: { flexShrink: 0 },
  center: { fontSize: 5.6, fontWeight: 500, fontFamily: "inherit", fill: "#0A0A0A", letterSpacing: "-0.03em" },
  centerLabel: { fontSize: 2.8, fontWeight: 300, fontFamily: "inherit", fill: "#5A5A5A" },
  legend: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 2, flexGrow: 1, flexBasis: 200, minWidth: 0 },
  item: { display: "flex", alignItems: "center", gap: 10, paddingBlock: 7, paddingInline: 10, fontSize: 13, borderRadius: 999 },
  sw: { width: 10, height: 10, borderRadius: 999, flexShrink: 0, outlineWidth: 1, outlineStyle: "solid", outlineColor: "#0A0A0A", outlineOffset: -1 },
  name: { flexGrow: 1, minWidth: 0 },
  val: { display: "grid", justifyItems: "end", fontSize: 15, fontWeight: 300, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" },
  note: { fontSize: 11, fontWeight: 400, color: "#5A5A5A" },
})
