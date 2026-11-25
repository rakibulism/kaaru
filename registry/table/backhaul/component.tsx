import * as stylex from "@stylexjs/stylex"

import type { TableColumn, TableProps, TableStatus } from "../_contract"

/** 64px rows on soft hairlines under tiny uppercase headers; statuses are tinted pills in green, amber, pink or blue. */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const align = (c: TableColumn) => (c.kind === "number" ? styles.right : styles.left)
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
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
            {rows.map((r) => (
              <tr key={r.id} {...stylex.props(styles.tr)}>
                {columns.map((c, i) => {
                  const v = r[c.key]
                  if (c.kind === "status") {
                    const tone: TableStatus = statusTone[String(v)] ?? "neutral"
                    return (
                      <td key={c.key} {...stylex.props(styles.td, styles.left)}>
                        <span {...stylex.props(styles.pill, PILL[tone])}>{v}</span>
                      </td>
                    )
                  }
                  const Cell = i === 0 ? "th" : "td"
                  return (
                    <Cell
                      key={c.key}
                      {...(i === 0 ? { scope: "row" as const } : {})}
                      {...stylex.props(styles.td, align(c), i === 0 && styles.first, c.kind === "number" && styles.num, c.kind === "muted" && styles.muted)}
                    >
                      {v}
                    </Cell>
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
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    width: "100%",
    minWidth: 0,
    padding: { default: 22, "@media (max-width: 860px)": 18 },
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E6E6EA",
    borderRadius: 22,
    color: "#0C0C0E",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, fontSize: 17, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.25 },
  lede: { margin: 0, fontSize: 13, color: "#66666C" },
  scroll: { overflowX: "auto", minWidth: 0 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14 },
  th: { height: 30, paddingInline: 8, fontSize: 11, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", color: "#66666C", whiteSpace: "nowrap" },
  left: { textAlign: "left" },
  right: { textAlign: "right" },
  tr: { borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "#EFEFF2" },
  td: { height: 64, paddingInline: 8, fontSize: 14, fontWeight: 400, whiteSpace: "nowrap" },
  first: { fontWeight: 500 },
  num: { fontVariantNumeric: "tabular-nums", fontWeight: 500 },
  muted: { color: "#66666C", fontSize: 12.5 },
  pill: { display: "inline-flex", alignItems: "center", paddingInline: 8, paddingBlock: 2, borderRadius: 999, fontSize: 11.5, fontWeight: 600, whiteSpace: "nowrap" },
  positive: { backgroundColor: "#E4F7EA", color: "#13803A" },
  warning: { backgroundColor: "#FDEED9", color: "#8C5410" },
  critical: { backgroundColor: "#FCE8F1", color: "#C2255C" },
  neutral: { backgroundColor: "#E5EEFD", color: "#1754EA" },
})

const PILL = { positive: styles.positive, warning: styles.warning, critical: styles.critical, neutral: styles.neutral }
