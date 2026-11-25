import * as stylex from "@stylexjs/stylex"

import type { TableColumn, TableProps, TableRow, TableStatus } from "../_contract"

export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const cell = (col: TableColumn, row: TableRow) => {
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
    return value
  }

  return (
    <section {...stylex.props(styles.root)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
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
                {columns.map((col) => (
                  <td
                    key={col.key}
                    {...stylex.props(styles.td, col.kind === "number" && styles.num, col.kind === "muted" && styles.muted)}
                  >
                    {cell(col, row)}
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

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#e7e3dc",
    borderRadius: 10,
    color: "#1b1a18",
    fontFamily: "inherit",
    overflow: "hidden",
  },
  head: { display: "flex", flexDirection: "column", gap: 2, padding: "14px 16px 12px" },
  title: { margin: 0, fontSize: 13, fontWeight: 600 },
  subtitle: { margin: 0, fontSize: 12, color: "#8a857d" },
  scroll: { overflowX: "auto", outlineOffset: -2 },
  table: { width: "100%", minWidth: 520, borderCollapse: "collapse", fontSize: 12 },
  th: {
    paddingBlock: 8,
    paddingInline: 16,
    textAlign: "start",
    fontWeight: 500,
    color: "#8a857d",
    whiteSpace: "nowrap",
    backgroundColor: "#fbfaf7",
    borderBlockWidth: 1,
    borderBlockStyle: "solid",
    borderBlockColor: "#e7e3dc",
  },
  tr: { backgroundColor: { default: "transparent", ":hover": "#fbfaf7" } },
  td: {
    height: 36,
    paddingInline: 16,
    whiteSpace: "nowrap",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#f0ede7",
  },
  num: { textAlign: "end", fontVariantNumeric: "tabular-nums" },
  muted: { color: "#8a857d", fontVariantNumeric: "tabular-nums" },
  status: { display: "inline-flex", alignItems: "center", gap: 6 },
  dot: { width: 6, height: 6, borderRadius: "50%", flexShrink: 0 },
})

const dots = stylex.create({
  positive: { backgroundColor: "#1f7a4d" },
  warning: { backgroundColor: "#9a5b00" },
  critical: { backgroundColor: "#b8382c" },
  neutral: { backgroundColor: "#b5b0a7" },
})
