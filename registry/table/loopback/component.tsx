import * as stylex from "@stylexjs/stylex"

import type { TableColumn, TableProps, TableStatus } from "../_contract"

/** Light figures in a hairline table, statuses as gray pills with a colored dot. */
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
              <tr key={r.id}>
                {columns.map((c, i) => {
                  const v = r[c.key]
                  if (c.kind === "status") {
                    const tone: TableStatus = statusTone[String(v)] ?? "neutral"
                    return (
                      <td key={c.key} {...stylex.props(styles.td, styles.left)}>
                        <span {...stylex.props(styles.state, tone === "critical" && styles.stateOn)}>
                          <span aria-hidden {...stylex.props(styles.dot, DOT[tone])} />
                          {v}
                        </span>
                      </td>
                    )
                  }
                  const Cell = i === 0 ? "th" : "td"
                  return (
                    <Cell
                      key={c.key}
                      {...(i === 0 ? { scope: "row" as const } : {})}
                      {...stylex.props(styles.td, align(c), i === 0 && styles.rowHead, c.kind === "number" && styles.num, c.kind === "muted" && styles.muted)}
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
    gap: 16,
    width: "100%",
    minWidth: 0,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 15, fontWeight: 400 },
  lede: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5A5A5A" },
  scroll: { overflowX: "auto", minWidth: 0 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  th: { paddingBottom: 8, paddingInline: 6, fontSize: 12, fontWeight: 400, color: "#5A5A5A", whiteSpace: "nowrap" },
  left: { textAlign: "left" },
  right: { textAlign: "right" },
  td: {
    paddingBlock: 9,
    paddingInline: 6,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#EFEFEF",
    fontSize: 13,
    fontWeight: 400,
    whiteSpace: "nowrap",
  },
  rowHead: { fontWeight: 400 },
  num: { fontSize: 15, fontWeight: 300, fontVariantNumeric: "tabular-nums" },
  muted: { color: "#5A5A5A", fontWeight: 300 },
  state: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 26,
    paddingInline: 10,
    borderRadius: 999,
    backgroundColor: "#F1F1F1",
    fontSize: 12,
  },
  stateOn: { backgroundColor: "#0A0A0A", color: "#FFFFFF" },
  dot: { width: 7, height: 7, flexShrink: 0, borderRadius: 999 },
  dotOk: { backgroundColor: "#76FB91", outlineWidth: 1, outlineStyle: "solid", outlineColor: "#0A0A0A" },
  dotWarn: { backgroundColor: "#D9EB7A", outlineWidth: 1, outlineStyle: "solid", outlineColor: "#0A0A0A" },
  dotBad: { backgroundColor: "#F54E46" },
  dotNeutral: { backgroundColor: "#C9C9C9" },
})

const DOT = { positive: styles.dotOk, warning: styles.dotWarn, critical: styles.dotBad, neutral: styles.dotNeutral }
