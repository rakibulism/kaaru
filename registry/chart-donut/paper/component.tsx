import * as stylex from "@stylexjs/stylex"
import { arc, pie } from "d3-shape"

import type { DonutChartProps, DonutSegment } from "../_contract"

const COLORS = ["#1b1a18", "#6e6a63", "#b3ab9f", "#ddd7cd", "#efebe4", "#8a857d"]
const SIZE = 148

export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const total = segments.reduce((a, s) => a + s.value, 0) || 1
  const arcs = pie<DonutSegment>().value((s) => s.value).sort(null).padAngle(0.012)(segments)
  const shape = arc<(typeof arcs)[number]>().innerRadius(SIZE / 2 - 10).outerRadius(SIZE / 2)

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
              <span aria-hidden {...stylex.props(styles.swatch, styles.fill(COLORS[i % COLORS.length]))} />
              <span {...stylex.props(styles.label)}>{s.label}</span>
              <span {...stylex.props(styles.value)}>{s.value.toLocaleString("en-US")}</span>
              <span {...stylex.props(styles.pct)}>{((s.value / total) * 100).toFixed(0)}%</span>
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
    gap: 16,
    padding: 16,
    minWidth: 0,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#e7e3dc",
    borderRadius: 10,
    color: "#1b1a18",
    fontFamily: "inherit",
  },
  head: { display: "flex", flexDirection: "column", gap: 2 },
  title: { margin: 0, fontSize: 13, fontWeight: 500 },
  subtitle: { margin: 0, fontSize: 12, color: "#8a857d" },
  body: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 24 },
  ring: { position: "relative", width: SIZE, height: SIZE, flexShrink: 0 },
  center: {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  centerValue: { fontSize: 22, fontWeight: 400, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" },
  centerLabel: { fontSize: 11, color: "#8a857d" },
  legend: { listStyle: "none", margin: 0, padding: 0, flex: "1 1 180px", minWidth: 0, display: "flex", flexDirection: "column" },
  row: {
    display: "grid",
    gridTemplateColumns: "10px minmax(0, 1fr) auto 36px",
    alignItems: "center",
    gap: 10,
    paddingBlock: 7,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: { default: "#efebe4", ":last-child": "transparent" },
    fontSize: 12,
  },
  swatch: { width: 8, height: 8, borderRadius: 2, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(27, 26, 24, 0.12)", boxSizing: "border-box" },
  label: { color: "#5d5952", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  value: { fontVariantNumeric: "tabular-nums" },
  pct: { textAlign: "end", color: "#8a857d", fontVariantNumeric: "tabular-nums" },
  fill: (backgroundColor: string) => ({ backgroundColor }),
})
