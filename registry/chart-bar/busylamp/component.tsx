import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const int = new Intl.NumberFormat("en-US")

/** Bar list of rounded gray tiles: name and value, a blue share capsule and the share in words; the story's row is outlined in ink. */
export function BarChart({ title, subtitle, data, unit, highlight }: BarChartProps) {
  const total = data.reduce((a, d) => a + d.value, 0) || 1
  const max = Math.max(1, ...data.map((d) => d.value))
  const sp = title.indexOf(" ")
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.titles)}>
        <h2 {...stylex.props(styles.title)}>
          {sp < 0 ? title : title.slice(0, sp)}
          {sp < 0 ? null : <span {...stylex.props(styles.rest)}>{title.slice(sp)}</span>}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.list)}>
        {data.map((d) => {
          const on = d.label === highlight
          const share = (d.value / total) * 100
          return (
            <li key={d.label} aria-current={on ? "true" : undefined} {...stylex.props(styles.row, on && styles.rowOn)}>
              <span {...stylex.props(styles.top)}>
                <span {...stylex.props(styles.name)}>{d.label}</span>
                <span {...stylex.props(styles.value)}>
                  {int.format(d.value)}
                  {unit ?? ""}
                </span>
              </span>
              <span aria-hidden {...stylex.props(styles.bar)}>
                <span {...stylex.props(styles.fill, on && styles.fillOn, styles.w((d.value / max) * 100))} />
              </span>
              <span {...stylex.props(styles.meta)}>{share.toFixed(1)}%</span>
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
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 24,
    borderRadius: 28,
    backgroundColor: "#FAFAFA",
    color: "#111214",
    fontFamily: "inherit",
  },
  titles: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 20, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em", textWrap: "balance" },
  rest: { color: "#5D5F66", fontWeight: 500 },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5D5F66" },
  list: { display: "grid", gap: 8, margin: 0, padding: 0, listStyle: "none" },
  row: {
    display: "grid",
    gap: 6,
    paddingBlock: 12,
    paddingInline: 14,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 20,
    backgroundColor: { default: "#F0F0F1", ":hover": "#E6E7E9" },
    transitionProperty: "background-color",
    transitionDuration: "160ms",
  },
  rowOn: { backgroundColor: { default: "#FAFAFA", ":hover": "#FAFAFA" }, borderColor: "#111214" },
  top: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 },
  name: { fontSize: 15, fontWeight: 700 },
  value: { fontSize: 18, fontWeight: 600, fontVariantNumeric: "tabular-nums" },
  bar: { height: 6, borderRadius: 999, backgroundColor: "#EAEBED", overflow: "hidden" },
  fill: { display: "block", height: "100%", borderRadius: 999, backgroundColor: "#0062B8" },
  fillOn: { backgroundColor: "#111214" },
  w: (pct: number) => ({ width: `${pct}%` }),
  meta: { fontSize: 12.5, color: "#5D5F66", fontVariantNumeric: "tabular-nums" },
})
