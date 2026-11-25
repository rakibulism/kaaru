import * as stylex from "@stylexjs/stylex"

import type { TableColumn, TableProps, TableRow, TableStatus } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** Hairline rows on a white card: a bold first column, status as a colored dot, numbers right-aligned. */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const cell = (col: TableColumn, row: TableRow, first: boolean) => {
    const value = row[col.key]
    if (col.kind === "status") {
      const tone: TableStatus = statusTone[String(value)] ?? "neutral"
      return (
        <span {...stylex.props(styles.status)}>
          <span aria-hidden {...stylex.props(styles.dot, dots[tone])} />
          {value}
        </span>
      )
    }
    if (first) return <strong {...stylex.props(styles.name)}>{value}</strong>
    return value
  }

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span aria-hidden {...stylex.props(styles.square)} />
          {title}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.scroll)} tabIndex={0} role="region" aria-label={title}>
        <table {...stylex.props(styles.table)}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} scope="col" {...stylex.props(styles.th, col.kind === "number" && styles.num)}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} {...stylex.props(styles.tr)}>
                {columns.map((col, i) => (
                  <td key={col.key} {...stylex.props(styles.td, col.kind === "number" && styles.num, col.kind === "muted" && styles.muted)}>
                    {cell(col, row, i === 0)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

const dots = stylex.create({
  positive: { backgroundColor: "#3E9C8A" },
  warning: { backgroundColor: "#E0A33A" },
  critical: { backgroundColor: "#FF6A00" },
  neutral: { backgroundColor: "#8E6BD6" },
})

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    color: "#1B1A1D",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, display: "flex", alignItems: "center", gap: 10, fontSize: 16, fontWeight: 400, letterSpacing: "-0.01em" },
  square: { width: 16, height: 16, flexShrink: 0, borderRadius: 5, backgroundColor: "#FF6A00" },
  lede: { margin: 0, fontSize: 13, color: "#6B6B70", paddingLeft: 26 },
  scroll: { overflowX: "auto", minWidth: 0, borderRadius: 4, outlineColor: "#FF6A00", outlineOffset: 3 },
  table: { width: "100%", minWidth: 520, borderCollapse: "collapse", fontVariantNumeric: "tabular-nums" },
  th: {
    paddingBottom: 8,
    paddingInline: 6,
    textAlign: "left",
    fontSize: 11,
    fontWeight: 400,
    color: "#6B6B70",
    whiteSpace: "nowrap",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#EEEEEF",
  },
  tr: { borderTopWidth: { default: 1, ":first-child": 0 }, borderTopStyle: "solid", borderTopColor: "#EEEEEF" },
  td: { height: 60, paddingBlock: 8, paddingInline: 6, fontSize: 14, whiteSpace: "nowrap" },
  num: { textAlign: "right" },
  muted: { color: "#6B6B70", fontSize: 12 },
  name: { fontWeight: 500 },
  status: { display: "inline-flex", alignItems: "center", gap: 8 },
  dot: { width: 10, height: 10, flexShrink: 0, borderRadius: 999 },
})
