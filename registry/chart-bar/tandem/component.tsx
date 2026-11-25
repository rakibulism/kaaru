import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const int = new Intl.NumberFormat("en-US")

/** Labeled rows in a gray tile, each with its count and a thin round ink bar under it; the highlighted one is violet. */
export function BarChart({ title, subtitle, data, unit = "", highlight }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.h2)}>{title}</h2>
        <p {...stylex.props(s.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(s.list)}>
        {data.map((d) => {
          const on = d.label === highlight
          return (
            <li key={d.label} {...stylex.props(s.row)}>
              <span {...stylex.props(s.label, on && s.labelOn)}>{d.label}</span>
              <span {...stylex.props(s.n)}>
                {int.format(d.value)}
                {unit ? <span {...stylex.props(s.unit)}>{unit}</span> : null}
              </span>
              <span aria-hidden {...stylex.props(s.track)}>
                <span {...stylex.props(s.bar, on && s.barOn, s.w(`${(d.value / max) * 100}%`))} />
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    minWidth: 0,
    padding: 22,
    backgroundColor: "#E8E7EE",
    borderRadius: 16,
    color: "#0B0B0F",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "grid", gap: 2 },
  h2: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 14, color: "#5E5D63" },
  list: { display: "grid", gap: 10, margin: 0, padding: 0, listStyle: "none" },
  row: { display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", alignItems: "center", columnGap: 10, rowGap: 4, fontSize: 14 },
  label: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  labelOn: { fontWeight: 500 },
  n: { fontVariantNumeric: "tabular-nums", fontWeight: 500 },
  unit: { marginLeft: 2, fontWeight: 400, color: "#5E5D63" },
  track: { gridColumn: "1 / -1", height: 6, borderRadius: 999, backgroundColor: "#DCDBE2", overflow: "hidden" },
  bar: { display: "block", height: "100%", borderRadius: 999, backgroundColor: "#0B0B0F", transitionProperty: "width", transitionDuration: "220ms" },
  barOn: { backgroundColor: "#7000FF" },
  w: (w: string) => ({ width: w }),
})
