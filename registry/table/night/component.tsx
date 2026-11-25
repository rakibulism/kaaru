import * as stylex from "@stylexjs/stylex"

import type { TableColumn, TableProps, TableRow, TableStatus } from "../_contract"

export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const cell = (col: TableColumn, row: TableRow) => {
    const value = row[col.key]
    if (col.kind === "status") {
      const tone: TableStatus = statusTone[String(value)] ?? "neutral"
      return (
        <span {...stylex.props(styles.status, texts[tone])}>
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
    gap: 12,
    minWidth: 0,
    padding: "24px 8px 12px",
    backgroundColor: "#17181b",
    borderRadius: 18,
    color: "#ececee",
    fontFamily: "inherit",
  },
  head: { display: "flex", flexDirection: "column", gap: 4, paddingInline: 16 },
  title: { margin: 0, fontSize: 20, fontWeight: 300, letterSpacing: "-0.01em" },
  subtitle: { margin: 0, fontSize: 13, color: "#8d9098" },
  scroll: { overflowX: "auto", borderRadius: 12, outlineColor: "#9db4ff" },
  table: { width: "100%", minWidth: 560, borderCollapse: "separate", borderSpacing: 0, fontSize: 14 },
  th: {
    paddingBlock: 12,
    paddingInline: 16,
    textAlign: "start",
    fontSize: 12,
    fontWeight: 400,
    color: "#8d9098",
    whiteSpace: "nowrap",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#26282c",
  },
  tr: { backgroundColor: { default: "transparent", ":hover": "#1c1e24" } },
  td: { height: 52, paddingInline: 16, whiteSpace: "nowrap" },
  num: { textAlign: "end", fontVariantNumeric: "tabular-nums" },
  muted: { color: "#8d9098", fontVariantNumeric: "tabular-nums" },
  status: { display: "inline-flex", alignItems: "center", gap: 8 },
  dot: { width: 7, height: 7, borderRadius: "50%", flexShrink: 0 },
})

const dots = stylex.create({
  positive: { backgroundColor: "#7fd3a6" },
  warning: { backgroundColor: "#f2c46d" },
  critical: { backgroundColor: "#ff8f84" },
  neutral: { backgroundColor: "#6c6f77" },
})

const texts = stylex.create({
  positive: { color: "#ececee" },
  warning: { color: "#ececee" },
  critical: { color: "#ffb4ad" },
  neutral: { color: "#a9acb4" },
})
