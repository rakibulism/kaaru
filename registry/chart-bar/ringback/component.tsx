import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const COUNT = 24

/** Ranked rows of short pill dashes in a white tile. The called-out bar fills red-orange; the number and share are always in text. */
export function BarChart({ title, subtitle, data, unit, highlight }: BarChartProps) {
  const total = data.reduce((a, b) => a + b.value, 0) || 1
  const max = Math.max(1, ...data.map((d) => d.value))
  const fmt = (v: number) => `${Math.round(v).toLocaleString("en-US")}${unit ? ` ${unit}` : ""}`
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul aria-label={title} {...stylex.props(styles.tile)}>
        {data.map((d) => {
          const on = d.label === highlight
          const filled = Math.round((d.value / max) * COUNT)
          return (
            <li key={d.label} {...stylex.props(styles.row)}>
              <div {...stylex.props(styles.top)}>
                <span {...stylex.props(styles.name, on && styles.nameOn)}>{d.label}</span>
                <span {...stylex.props(styles.num)}>
                  {fmt(d.value)} <span {...stylex.props(styles.share)}>· {Math.round((d.value / total) * 100)}%</span>
                </span>
              </div>
              <span aria-hidden {...stylex.props(styles.dashes)} style={{ gridTemplateColumns: `repeat(${COUNT}, minmax(0, 1fr))` }}>
                {Array.from({ length: COUNT }, (_, i) => (
                  <span key={i} {...stylex.props(styles.dash, i < filled && (on ? styles.dashHot : styles.dashOn))} />
                ))}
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
    display: "flex",
    flexDirection: "column",
    gap: 16,
    minWidth: 0,
    padding: 22,
    backgroundColor: "#F9FAFC",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    borderRadius: 28,
    color: "#0B0D0E",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#5F646C" },
  tile: { listStyle: "none", margin: 0, display: "grid", gap: 12, padding: 18, borderRadius: 20, backgroundColor: "#FFFFFF" },
  row: { display: "grid", gap: 7 },
  top: { display: "flex", justifyContent: "space-between", gap: 8, fontSize: 13 },
  name: { color: "#5F646C", minWidth: 0 },
  nameOn: { color: "#0B0D0E", fontWeight: 500 },
  num: { fontWeight: 500, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" },
  share: { color: "#5F646C", fontWeight: 400 },
  dashes: { display: "grid", columnGap: 3, alignItems: "center", width: "100%" },
  dash: { height: 4, borderRadius: 999, backgroundColor: "#E6E9EF" },
  dashOn: { backgroundColor: "#0B0D0E" },
  dashHot: { backgroundColor: "#F04820" },
})
