import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const DASHES = 28

/**
 * Horizontal bars drawn as rows of pill dashes on one white tile, largest first. The bar the
 * story is about (or the largest) is off-hook red; the rest are ink. Each row carries its value
 * and its share of the total in text.
 */
export function BarChart({ title, subtitle, data, unit, highlight }: BarChartProps) {
  const total = data.reduce((n, d) => n + d.value, 0)
  const max = Math.max(...data.map((d) => d.value), 0.01)
  const lead = highlight ?? data.reduce((a, b) => (b.value > a.value ? b : a), data[0])?.label
  const fmt = (v: number) => `${v.toLocaleString("en-US")}${unit ? ` ${unit}` : ""}`
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.text)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.list)}>
        {data.map((d) => {
          const n = Math.max(1, Math.round((d.value / max) * DASHES))
          const isLead = d.label === lead
          return (
            <li key={d.label} {...stylex.props(styles.row)}>
              <div {...stylex.props(styles.top)}>
                <span {...stylex.props(styles.label)}>{d.label}</span>
                <span {...stylex.props(styles.amount)}>{fmt(d.value)}</span>
              </div>
              <span aria-hidden {...stylex.props(styles.dashes)}>
                {Array.from({ length: DASHES }, (_, i) => (
                  <span key={i} {...stylex.props(styles.dash, i < n && (isLead ? styles.dashLead : styles.dashOn))} />
                ))}
              </span>
              <span {...stylex.props(styles.detail)}>{total ? Math.round((d.value / total) * 100) : 0}% of total</span>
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
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#F8F7F3",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    borderRadius: { default: 28, [PHONE]: 24 },
    color: "#141312",
    fontFamily: "inherit",
  },
  text: { display: "grid", gap: 3, minWidth: 0 },
  title: { margin: 0, fontSize: 19, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.2 },
  lede: { margin: 0, fontSize: 13, color: "#5F5D57" },
  list: { display: "grid", gap: 16, margin: 0, padding: 16, listStyle: "none", borderRadius: 18, backgroundColor: "#FFFFFF" },
  row: { display: "grid", gap: 7 },
  top: { display: "flex", justifyContent: "space-between", gap: 8, fontSize: 14 },
  label: { minWidth: 0 },
  amount: { fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  dashes: { display: "flex", gap: 3, height: 16 },
  dash: { flexGrow: 1, flexBasis: 0, minWidth: 2, borderRadius: 999, backgroundColor: "#E1DFD8" },
  dashOn: { backgroundColor: "#141312" },
  dashLead: { backgroundColor: "#E1382D" },
  detail: { fontSize: 12, color: "#5F5D57" },
})
