import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const MOBILE = "@media (max-width: 767px)"
const int = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })

/**
 * Horizontal share bars: the name on the start side, a soft rounded track, the figure set firm at the end.
 * The bar the story is about fills in blue, the rest in light blue. Bars grow from the inline start,
 * so they mirror in right-to-left layouts on their own. On phones the bar drops under its name.
 */
export function BarChart({ title, subtitle, data, unit = "", highlight }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value), 0) || 1
  const total = data.reduce((n, d) => n + d.value, 0)
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.title)}>{title}</h2>
        <p {...stylex.props(s.subtitle)}>{subtitle}</p>
      </header>
      <div {...stylex.props(s.body)}>
        <ul aria-label={title} {...stylex.props(s.list)}>
          {data.map((d) => {
            const on = d.label === highlight
            const share = total ? (d.value / total) * 100 : 0
            return (
              <li key={d.label} {...stylex.props(s.row)}>
                <span {...stylex.props(s.name, on && s.nameOn)}>{d.label}</span>
                <span role="img" aria-label={`${d.label}: ${int.format(d.value)}${unit}, ${share.toFixed(0)}% of the total${on ? ", highlighted" : ""}`} {...stylex.props(s.track)}>
                  <span {...stylex.props(s.fill, on && s.fillOn)} style={{ width: `${(d.value / max) * 100}%` }} />
                </span>
                <span {...stylex.props(s.value)}>
                  <strong {...stylex.props(s.num)}>
                    {int.format(d.value)}
                    {unit}
                  </strong>
                  <span {...stylex.props(s.share)}>{share.toFixed(0)}%</span>
                </span>
              </li>
            )
          })}
        </ul>
        {highlight ? (
          <ul aria-hidden {...stylex.props(s.legend)}>
            <li {...stylex.props(s.key)}>
              <span {...stylex.props(s.fill, s.fillOn, s.swatch)} />
              {highlight}
            </li>
            <li {...stylex.props(s.key)}>
              <span {...stylex.props(s.fill, s.swatch)} />
              Others
            </li>
          </ul>
        ) : null}
      </div>
    </section>
  )
}

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    boxSizing: "border-box",
    minWidth: 0,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.075)",
    backgroundColor: "#FFFFFF",
    color: "#2A3342",
    fontFamily: "inherit",
  },
  head: { display: "flex", flexDirection: "column", gap: 2, paddingTop: 18, paddingInline: 20 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, color: "#2A3342", letterSpacing: "-0.01em", lineHeight: 1.3 },
  subtitle: { margin: 0, fontSize: 12.5, color: "#6E7480", lineHeight: 1.4 },
  body: { display: "flex", flexDirection: "column", gap: 14, padding: 20, paddingTop: 16 },
  list: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 },
  row: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 140px) minmax(0, 1fr) 104px", [MOBILE]: "minmax(0, 1fr) auto" },
    gridTemplateAreas: { default: '"name track value"', [MOBILE]: '"name value" "track track"' },
    columnGap: 12,
    rowGap: 5,
    alignItems: "center",
  },
  name: { gridArea: "name", fontSize: 13, fontWeight: 500, color: "#5E6673", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", minWidth: 0 },
  nameOn: { color: "#2A3342", fontWeight: 600 },
  track: { gridArea: "track", position: "relative", display: "block", height: 10, borderRadius: 8, backgroundColor: "#EFEFF1" },
  fill: { position: "absolute", insetBlock: 0, insetInlineStart: 0, borderRadius: 8, backgroundColor: "#B7D3FC" },
  fillOn: { backgroundColor: "#3284F6" },
  value: { gridArea: "value", display: "flex", alignItems: "baseline", justifyContent: "flex-end", gap: 6, whiteSpace: "nowrap" },
  num: { fontSize: 13, fontWeight: 500, fontVariantNumeric: "tabular-nums", color: "#2A3342" },
  share: { fontSize: 11.5, color: "#6E7480", fontVariantNumeric: "tabular-nums" },
  legend: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 14, fontSize: 12, color: "#5E6673" },
  key: { display: "inline-flex", alignItems: "center", gap: 6 },
  swatch: { position: "static", display: "block", flexShrink: 0, width: 10, height: 10, borderRadius: 2 },
})
