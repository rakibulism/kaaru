import * as stylex from "@stylexjs/stylex"

import type { TableColumn, TableProps, TableStatus } from "../_contract"

/** Tall rows on dotted rules, tabular figures, statuses as small square tags in yellow, ink or gray. */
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
                        <span {...stylex.props(styles.tag, TAG[tone])}>{v}</span>
                      </td>
                    )
                  }
                  const Cell = i === 0 ? "th" : "td"
                  return (
                    <Cell
                      key={c.key}
                      {...(i === 0 ? { scope: "row" as const } : {})}
                      {...stylex.props(styles.td, align(c), i === 0 && styles.first, c.kind === "muted" && styles.muted)}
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
    gap: { default: 20, "@media (max-width: 860px)": 16 },
    width: "100%",
    minWidth: 0,
    padding: { default: 24, "@media (max-width: 860px)": 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3 },
  title: { margin: 0, fontSize: { default: 18, "@media (max-width: 860px)": 17 }, fontWeight: 400, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#62625C" },
  scroll: { overflowX: "auto", minWidth: 0 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14 },
  th: { paddingBottom: 8, paddingInline: 4, fontSize: 12, fontWeight: 400, color: "#62625C", whiteSpace: "nowrap" },
  left: { textAlign: "left" },
  right: { textAlign: "right" },
  tr: { borderTopWidth: 1, borderTopStyle: "dotted", borderTopColor: "#DCDCD7" },
  td: { height: 52, paddingInline: 4, fontWeight: 400, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  first: { fontSize: 15 },
  muted: { color: "#62625C" },
  tag: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    height: 22,
    paddingInline: 6,
    borderRadius: 3,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  positive: { backgroundColor: "#F1F42B", color: "#0A0A0A" },
  critical: { backgroundColor: "#0A0A0A", color: "#FFFFFF" },
  warning: { backgroundColor: "#FFFFFF", color: "#0A0A0A", borderColor: "#0A0A0A" },
  neutral: { backgroundColor: "#E3E3DE", color: "#0A0A0A" },
})

const TAG = { positive: styles.positive, critical: styles.critical, warning: styles.warning, neutral: styles.neutral }
