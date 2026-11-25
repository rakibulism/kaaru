import { useId } from "react"
import * as stylex from "@stylexjs/stylex"

import type { HeatmapProps } from "../_contract"

/** Rounded cells in five lime steps, darkest is busiest, with the busiest slot written out above. */
export function Heatmap({ title, subtitle, rows, columns, values, unit = "" }: HeatmapProps) {
  const tableId = useId()
  const max = Math.max(1, ...values.flat())
  const step = (v: number) => (v <= 0 ? 0 : Math.min(4, Math.floor((v / max) * 4.999)))
  const every = columns.length > 8 ? 2 : 1
  let best = { r: 0, c: 0, v: -1 }
  values.forEach((row, r) => row.forEach((v, c) => v > best.v && (best = { r, c, v })))
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      {best.v >= 0 ? (
        <p {...stylex.props(styles.insight)}>
          Busiest:{" "}
          <strong {...stylex.props(styles.strong)}>
            {rows[best.r]} {columns[best.c]}
          </strong>
          , about {best.v.toLocaleString("en-US")} {unit}
        </p>
      ) : null}
      <div {...stylex.props(styles.wrap)}>
        <div role="img" aria-label={`${title}, ${subtitle}`} aria-describedby={tableId} {...stylex.props(styles.grid)} style={{ gridTemplateColumns: `36px repeat(${columns.length}, minmax(0, 1fr))` }}>
          <span />
          {columns.map((c, i) => (
            <span key={c} aria-hidden {...stylex.props(styles.colHead)}>
              {i % every === 0 ? c : ""}
            </span>
          ))}
          {rows.map((r, ri) => (
            <div key={r} {...stylex.props(styles.row)}>
              <span aria-hidden {...stylex.props(styles.rowHead)}>
                {r}
              </span>
              {columns.map((c, ci) => {
                const v = values[ri]?.[ci] ?? 0
                return <span key={c} title={`${r} ${c}: ${v} ${unit}`} {...stylex.props(styles.cell, LEVELS[step(v)])} />
              })}
            </div>
          ))}
        </div>
        <div aria-hidden {...stylex.props(styles.legend)}>
          <span>Fewer</span>
          {LEVELS.map((l, i) => (
            <span key={i} {...stylex.props(styles.key, l)} />
          ))}
          <span>More</span>
        </div>
        <div id={tableId} {...stylex.props(styles.sr)}>
          <table>
            <caption>{title}</caption>
            <thead>
              <tr>
                <th />
                {columns.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={r}>
                  <th>{r}</th>
                  {columns.map((c, ci) => (
                    <td key={c}>{values[ri]?.[ci] ?? 0}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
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
  insight: { margin: 0, fontSize: 13, color: "#5F646C" },
  strong: { color: "#0B0D0E", fontWeight: 600 },
  wrap: { display: "grid", gap: 12, minWidth: 0 },
  grid: { display: "grid", rowGap: 4, columnGap: 4, alignItems: "center", minWidth: 0 },
  row: { display: "contents" },
  colHead: { fontSize: 11, color: "#5F646C", textAlign: "left", whiteSpace: "nowrap", overflow: "hidden" },
  rowHead: { fontSize: 12, color: "#5F646C" },
  cell: { height: 24, borderRadius: 8, minWidth: 0 },
  legend: { display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "#5F646C", justifyContent: "flex-end" },
  key: { width: 14, height: 14, borderRadius: 999 },
  l0: { backgroundColor: "#EEF0F4" },
  l1: { backgroundColor: "#EEF9CC" },
  l2: { backgroundColor: "#C3FF00" },
  l3: { backgroundColor: "#7FA300" },
  l4: { backgroundColor: "#3A4A00" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})

const LEVELS = [styles.l0, styles.l1, styles.l2, styles.l3, styles.l4]
