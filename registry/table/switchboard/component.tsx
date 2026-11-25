import { useId } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TableColumn, TableProps, TableStatus } from "../_contract"

export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const id = useId()
  const cell = (c: TableColumn, v: string | number) => {
    if (c.kind === "status") {
      const tone: TableStatus = statusTone[String(v)] ?? "neutral"
      return <span {...stylex.props(styles.chip, CHIP[tone])}>{v}</span>
    }
    return v
  }
  return (
    <section aria-labelledby={id} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 id={id} {...stylex.props(styles.title)}>
          {title}
        </h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.scroll)}>
        <table aria-labelledby={id} {...stylex.props(styles.table)}>
          <thead>
            <tr>
              {columns.map((c, i) => (
                <th key={c.key} scope="col" {...stylex.props(styles.th, c.kind === "number" && styles.right, i === 0 && styles.first)}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} {...stylex.props(styles.tr)}>
                {columns.map((c, i) => {
                  const v = r[c.key] ?? ""
                  const content = cell(c, v)
                  return i === 0 ? (
                    <th key={c.key} scope="row" {...stylex.props(styles.td, styles.name, styles.first)}>
                      {content}
                    </th>
                  ) : (
                    <td key={c.key} {...stylex.props(styles.td, c.kind === "number" && styles.num, c.kind === "muted" && styles.muted)}>
                      {content}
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
    gap: 14,
    minWidth: 0,
    padding: 20,
    backgroundColor: "#1B2224",
    backgroundImage: "linear-gradient(165deg, rgba(255,255,255,0.035), rgba(255,255,255,0) 55%)",
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.06)",
    color: "#F2F4F3",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 16, fontWeight: 400, letterSpacing: "-0.005em" },
  subtitle: { margin: 0, fontSize: 13, color: "#99A8A3" },
  scroll: { overflowX: "auto", marginInline: -20, paddingInline: 20, scrollbarWidth: "thin" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14 },
  th: {
    paddingBlock: 8,
    paddingInline: 10,
    fontSize: 12,
    fontWeight: 400,
    color: "#99A8A3",
    textAlign: "left",
    whiteSpace: "nowrap",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(255,255,255,0.08)",
  },
  first: { paddingLeft: 0 },
  right: { textAlign: "right", paddingRight: 0 },
  tr: { backgroundColor: { default: "transparent", ":hover": "rgba(255,255,255,0.025)" } },
  td: {
    height: 50,
    paddingBlock: 8,
    paddingInline: 10,
    textAlign: "left",
    whiteSpace: "nowrap",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(255,255,255,0.05)",
  },
  name: { fontWeight: 400 },
  num: { textAlign: "right", paddingRight: 0, fontSize: 15, fontWeight: 300, fontVariantNumeric: "tabular-nums" },
  muted: { fontSize: 12, color: "#99A8A3", fontVariantNumeric: "tabular-nums" },
  chip: { display: "inline-flex", alignItems: "center", height: 24, paddingInline: 10, borderRadius: 999, fontSize: 12, whiteSpace: "nowrap" },
  positive: { backgroundColor: "#1D3E2E", color: "#3DDC68" },
  warning: { backgroundColor: "#3F3423", color: "#F2B45A" },
  critical: { backgroundColor: "#43262A", color: "#FF7A72" },
  neutral: { backgroundColor: "#1E3538", color: "#7CC4CC" },
})

const CHIP: Record<TableStatus, stylex.StyleXStyles> = {
  positive: styles.positive,
  warning: styles.warning,
  critical: styles.critical,
  neutral: styles.neutral,
}
