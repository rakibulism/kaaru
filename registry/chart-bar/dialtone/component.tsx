import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

/** Thin rounded bar rows: label, track, amount. The highlighted (or biggest) bar gets the ink; the rest stay soft gray. */
export function BarChart({ title, subtitle, data, unit = "", highlight }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1)
  const top = highlight ?? data.reduce((a, b) => (b.value > a.value ? b : a), data[0])?.label
  const fmt = (v: number) => `${v.toLocaleString("en-US")}${unit}`
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.list)}>
        {data.map((d) => {
          const on = d.label === top
          return (
            <li key={d.label} title={`${d.label}: ${fmt(d.value)}`} {...stylex.props(styles.row)}>
              <span {...stylex.props(styles.label, on && styles.labelOn)}>{d.label}</span>
              <span {...stylex.props(styles.track)} aria-hidden="true">
                <span {...stylex.props(styles.fill, on && styles.fillOn)} style={{ width: `${(d.value / max) * 100}%` }} />
              </span>
              <span {...stylex.props(styles.amount)}>{fmt(d.value)}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 24,
    padding: 20,
    display: "grid",
    gap: 16,
    alignContent: "start",
    minWidth: 0,
    color: "#16191d",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2, paddingTop: 4 },
  title: { margin: 0, fontSize: 17, fontWeight: 400, color: "#0f1114" },
  subtitle: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5d6168" },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 },
  row: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 120px) minmax(0, 1fr) auto",
    alignItems: "center",
    gap: 10,
    fontSize: 13,
    paddingBlock: 2,
  },
  label: { color: "#16191d", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  labelOn: { color: "#0f1114", fontWeight: 500 },
  track: { height: 6, borderRadius: 999, backgroundColor: "#eef0f1", overflow: "hidden" },
  fill: {
    display: "block",
    height: "100%",
    borderRadius: 999,
    backgroundColor: "#868a91",
    transitionProperty: "width",
    transitionDuration: "320ms",
  },
  fillOn: { backgroundColor: "#0f1114" },
  amount: { minWidth: 56, textAlign: "right", fontVariantNumeric: "tabular-nums", color: "#0f1114" },
})
