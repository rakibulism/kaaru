import * as stylex from "@stylexjs/stylex"

import type { TableColumn, TableProps, TableStatus } from "../_contract"

/** Hairline rows in an off-white card: small muted headers, right-aligned tabular numbers, soft tinted status chips. */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const align = (c: TableColumn) => (c.kind === "number" ? styles.num : null)
  return (
    <section {...stylex.props(styles.card)} aria-label={title}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.scroll)}>
        <table {...stylex.props(styles.table)}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" {...stylex.props(styles.th, align(c))}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} {...stylex.props(styles.tr)}>
                {columns.map((c, i) => {
                  const value = row[c.key]
                  if (c.kind === "status") {
                    const tone: TableStatus = statusTone[String(value)] ?? "neutral"
                    return (
                      <td key={c.key} {...stylex.props(styles.td)}>
                        <span {...stylex.props(styles.chip, styles[tone])}>{value}</span>
                      </td>
                    )
                  }
                  return (
                    <td
                      key={c.key}
                      {...stylex.props(
                        styles.td,
                        i === 0 && styles.first,
                        c.kind === "muted" && styles.muted,
                        c.kind === "number" && styles.num,
                      )}
                    >
                      {typeof value === "number" ? value.toLocaleString("en-US") : value}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

const styles = stylex.create({
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 24,
    padding: 20,
    display: "grid",
    gap: 16,
    alignContent: "start",
    minWidth: 0,
    color: "#16191d",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2, paddingTop: 4 },
  title: { margin: 0, fontSize: 17, fontWeight: 400, color: "#0f1114" },
  subtitle: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5d6168" },
  scroll: { overflowX: "auto", minWidth: 0, scrollbarWidth: "thin" },
  table: { width: "100%", minWidth: 480, borderCollapse: "collapse", fontSize: 14 },
  th: {
    paddingTop: 0,
    paddingBottom: 10,
    paddingInline: 6,
    textAlign: "left",
    fontSize: 12,
    fontWeight: 400,
    color: "#5d6168",
    whiteSpace: "nowrap",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#e4e6e8",
  },
  tr: {
    borderBottomWidth: { default: 1, ":last-child": 0 },
    borderBottomStyle: "solid",
    borderBottomColor: "#e4e6e8",
  },
  td: { paddingBlock: 10, paddingInline: 6, color: "#16191d", whiteSpace: "nowrap", verticalAlign: "middle" },
  first: { color: "#0f1114", maxWidth: 220, overflow: "hidden", textOverflow: "ellipsis" },
  muted: { fontSize: 13, color: "#5d6168" },
  num: { textAlign: "right", fontVariantNumeric: "tabular-nums" },
  chip: { display: "inline-block", fontSize: 12, paddingBlock: 3, paddingInline: 8, borderRadius: 999 },
  positive: { backgroundColor: "rgba(60,207,85,.18)", color: "#16772b" },
  warning: { backgroundColor: "#eef0f1", color: "#8a5a00" },
  critical: { backgroundColor: "rgba(242,106,79,.16)", color: "#c23a20" },
  neutral: { backgroundColor: "#eef0f1", color: "#5d6168" },
})
