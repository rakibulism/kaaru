import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const PHONE = "@media (max-width: 720px)"

/** Horizontal rows on a white panel: label, figure and share, over a thick rounded track. The called-out row turns ink. */
export function BarChart({ title, subtitle, data, unit, highlight }: BarChartProps) {
  const total = data.reduce((a, d) => a + d.value, 0) || 1
  const max = Math.max(...data.map((d) => d.value), 1)
  const fmt = (v: number) => `${v.toLocaleString("en-US")}${unit ?? ""}`
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.list)}>
        {data.map((d) => {
          const on = d.label === highlight
          return (
            <li key={d.label} {...stylex.props(styles.row)}>
              <span {...stylex.props(styles.rowHead)}>
                <span {...stylex.props(styles.label, on && styles.labelOn)}>{d.label}</span>
                <span {...stylex.props(styles.value)}>
                  <strong {...stylex.props(styles.strong)}>{fmt(d.value)}</strong>
                  <span {...stylex.props(styles.pct)}>{Math.round((d.value / total) * 100)}%</span>
                </span>
              </span>
              <span aria-hidden {...stylex.props(styles.track)}>
                <span {...stylex.props(styles.bar, on && styles.barOn, styles.w(d.value / max))} />
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    padding: 24,
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 32, [PHONE]: 24 },
    color: "#161616",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 18, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#545454" },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 4 },
  row: { display: "grid", gap: 8, paddingBlock: 8 },
  rowHead: { display: "flex", justifyContent: "space-between", gap: 8, fontSize: 14 },
  label: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  labelOn: { fontWeight: 500 },
  value: { display: "flex", gap: 8, flexShrink: 0, fontVariantNumeric: "tabular-nums" },
  strong: { fontWeight: 500 },
  pct: { color: "#545454", width: 36, textAlign: "right" },
  track: { display: "block", height: 8, borderRadius: 999, backgroundColor: "#EBEBEB" },
  bar: { display: "block", height: "100%", borderRadius: 999, backgroundColor: "#FF5401", transitionProperty: "width", transitionDuration: "300ms" },
  barOn: { backgroundColor: "#161616" },
  w: (p: number) => ({ width: `${p * 100}%` }),
})
