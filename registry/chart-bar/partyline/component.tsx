import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** Three-column rows on a dark card: the band, a thin green bar in a field track, the count. */
export function BarChart({ title, subtitle, data, unit, highlight }: BarChartProps) {
  const max = Math.max(1, ...data.map((d) => d.value))
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.list)}>
        {data.map((d) => {
          const on = highlight === undefined || d.label === highlight
          return (
            <li key={d.label} {...stylex.props(styles.row, d.label === highlight && styles.rowOn)}>
              <span {...stylex.props(styles.band, d.label === highlight && styles.bandOn)}>
                {d.label}
              </span>
              <span aria-hidden {...stylex.props(styles.track)}>
                <span {...stylex.props(styles.bar, !on && styles.barQuiet, styles.w(d.value / max))} />
              </span>
              <span {...stylex.props(styles.num)}>
                {d.value.toLocaleString("en-US")}
                {unit ?? ""}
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
    padding: { default: 24, "@media (max-width: 640px)": 18 },
    backgroundColor: "#141316",
    borderRadius: 28,
    color: "#F5F4F2",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#A6A3AB", fontWeight: 300 },
  list: { listStyle: "none", margin: 0, marginInline: -8, padding: 0, display: "grid", gap: 4 },
  row: {
    display: "grid",
    gridTemplateColumns: "88px 1fr 60px",
    alignItems: "center",
    gap: 10,
    minHeight: { default: 0, [PHONE]: 44 },
    paddingBlock: 8,
    paddingInline: 8,
    borderRadius: 14,
    backgroundColor: { default: "transparent", ":hover": "#222021" },
    fontSize: 13,
  },
  rowOn: { backgroundColor: { default: "#1C1B1F", ":hover": "#222021" } },
  band: { color: "#A6A3AB", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  bandOn: { color: "#F5F4F2", fontWeight: 500 },
  track: { height: 8, borderRadius: 999, backgroundColor: "#222021", overflow: "hidden" },
  bar: { display: "block", height: "100%", borderRadius: 999, backgroundColor: "#6ECC64" },
  barQuiet: { backgroundColor: "#55525A" },
  w: (p: number) => ({ width: `${Math.max(2, p * 100)}%` }),
  num: { textAlign: "right", fontWeight: 400, fontVariantNumeric: "tabular-nums" },
})
