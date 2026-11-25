import * as stylex from "@stylexjs/stylex"

import type { TableProps, TableStatus } from "../_contract"

/** Rows on sage glass split by faint hairlines, the first column set a touch larger, status as soft pills. */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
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
                <th key={c.key} scope="col" {...stylex.props(styles.th, c.kind === "number" && styles.right)}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={r.id} {...stylex.props(styles.tr)}>
                {columns.map((c, ci) => {
                  const v = r[c.key]
                  const cell = [styles.td, ri === 0 && styles.firstRow]
                  if (c.kind === "status") {
                    const tone: TableStatus = statusTone[String(v)] ?? "neutral"
                    return (
                      <td key={c.key} {...stylex.props(...cell)}>
                        <span {...stylex.props(styles.pill, styles[tone])}>{v}</span>
                      </td>
                    )
                  }
                  return (
                    <td
                      key={c.key}
                      {...stylex.props(...cell, ci === 0 && styles.lead, c.kind === "number" && styles.num, c.kind === "muted" && styles.muted)}
                    >
                      {v}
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
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 20,
    backgroundColor: "#E7EBDE",
    borderRadius: 24,
    color: "#1E2812",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 15, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#545E47" },
  scroll: { overflowX: "auto", marginInline: -4, paddingInline: 4 },
  table: { width: "100%", minWidth: 520, borderCollapse: "collapse", fontVariantNumeric: "tabular-nums" },
  th: { paddingBlock: 6, paddingInline: 8, textAlign: "left", fontSize: 12, fontWeight: 500, color: "#545E47", whiteSpace: "nowrap" },
  right: { textAlign: "right" },
  tr: { backgroundColor: { default: "transparent", ":hover": "rgba(120,128,100,0.10)" }, transitionProperty: "background-color", transitionDuration: "140ms" },
  td: {
    paddingBlock: 10,
    paddingInline: 8,
    fontSize: 14,
    whiteSpace: "nowrap",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(60,70,40,0.09)",
  },
  firstRow: { borderTopColor: "rgba(60,70,40,0.16)" },
  lead: { fontSize: 15, fontWeight: 500, letterSpacing: "-0.01em" },
  num: { textAlign: "right", fontWeight: 500 },
  muted: { fontSize: 13, color: "#545E47" },
  pill: { display: "inline-flex", alignItems: "center", height: 24, paddingInline: 10, borderRadius: 999, fontSize: 12, fontWeight: 500, color: "#1E2812" },
  positive: { backgroundColor: "#DFF3A6" },
  warning: { backgroundColor: "#FDC985" },
  critical: { backgroundColor: "rgba(148,66,15,0.14)", color: "#94420F" },
  neutral: { backgroundColor: "rgba(120,128,100,0.14)" },
})
