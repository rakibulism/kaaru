import * as stylex from "@stylexjs/stylex"
import { arc, pie } from "d3-shape"

import type { DonutChartProps, DonutSegment } from "../_contract"

const COLORS = ["#9db4ff", "#6f86d6", "#4a5a96", "#5b6072", "#3d4150", "#2f3a63"]
const SIZE = 184

export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const total = segments.reduce((a, s) => a + s.value, 0) || 1
  const arcs = pie<DonutSegment>().value((s) => s.value).sort(null).padAngle(0.03)(segments)
  const shape = arc<(typeof arcs)[number]>()
    .innerRadius(SIZE / 2 - 20)
    .outerRadius(SIZE / 2)
    .cornerRadius(4)

  return (
    <section {...stylex.props(styles.root)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>

      <div {...stylex.props(styles.body)}>
        <div {...stylex.props(styles.ring)}>
          <svg width={SIZE} height={SIZE} viewBox={`${-SIZE / 2} ${-SIZE / 2} ${SIZE} ${SIZE}`} aria-hidden>
            {arcs.map((a, i) => (
              <path key={a.data.label} d={shape(a) ?? ""} fill={COLORS[i % COLORS.length]} />
            ))}
          </svg>
          <div {...stylex.props(styles.center)}>
            <span {...stylex.props(styles.centerValue)}>{centerValue}</span>
            <span {...stylex.props(styles.centerLabel)}>{centerLabel}</span>
          </div>
        </div>

        <ul {...stylex.props(styles.legend)}>
          {segments.map((s, i) => (
            <li key={s.label} {...stylex.props(styles.row)}>
              <span {...stylex.props(styles.labelLine)}>
                <span aria-hidden {...stylex.props(styles.swatch, styles.fill(COLORS[i % COLORS.length]))} />
                <span {...stylex.props(styles.label)}>{s.label}</span>
              </span>
              <span {...stylex.props(styles.figures)}>
                <span {...stylex.props(styles.pct)}>{((s.value / total) * 100).toFixed(0)}%</span>
                <span {...stylex.props(styles.value)}>{s.value.toLocaleString("en-US")}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 24,
    padding: 24,
    minWidth: 0,
    backgroundColor: "#17181b",
    borderRadius: 18,
    color: "#ececee",
    fontFamily: "inherit",
  },
  head: { display: "flex", flexDirection: "column", gap: 4 },
  title: { margin: 0, fontSize: 15, fontWeight: 400 },
  subtitle: { margin: 0, fontSize: 12, color: "#8d9098" },
  body: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 32 },
  ring: { position: "relative", width: SIZE, height: SIZE, flexShrink: 0 },
  center: {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  centerValue: { fontSize: 34, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  centerLabel: { fontSize: 12, color: "#8d9098" },
  legend: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    flex: "1 1 200px",
    minWidth: 0,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
    gap: 16,
  },
  row: { display: "flex", flexDirection: "column", gap: 6 },
  labelLine: { display: "flex", alignItems: "center", gap: 8, minWidth: 0 },
  swatch: { width: 10, height: 3, borderRadius: 2, flexShrink: 0 },
  label: { fontSize: 12, color: "#a9acb4", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  figures: { display: "flex", alignItems: "baseline", gap: 8, paddingLeft: 18 },
  pct: { fontSize: 22, fontWeight: 300, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" },
  value: { fontSize: 12, color: "#8d9098", fontVariantNumeric: "tabular-nums" },
  fill: (backgroundColor: string) => ({ backgroundColor }),
})
