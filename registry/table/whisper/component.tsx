import { useId } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TableColumn, TableProps, TableRow, TableStatus } from "../_contract"

const PHONE = "@media (max-width: 860px)"

export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const id = useId()
  const last = columns.length - 1

  const cell = (col: TableColumn, row: TableRow, i: number) => {
    const raw = row[col.key]
    const text = raw === undefined ? "" : String(raw)
    const kind = col.kind ?? "text"
    const edge = [i === 0 && styles.first, i === last && styles.last]
    if (i === 0) {
      return (
        <th key={col.key} scope="row" {...stylex.props(styles.td, styles.left, styles.name, ...edge)}>
          {text}
        </th>
      )
    }
    if (kind === "status") {
      const tone: TableStatus = statusTone[text] ?? "neutral"
      return (
        <td key={col.key} {...stylex.props(styles.td, styles.left, ...edge)}>
          <span {...stylex.props(styles.tag, styles[`tag_${tone}`])}>
            <span aria-hidden {...stylex.props(styles.dot, styles[`dot_${tone}`])} />
            {text}
          </span>
        </td>
      )
    }
    return (
      <td key={col.key} {...stylex.props(styles.td, kind === "number" ? styles.num : styles.left, kind === "muted" && styles.muted, ...edge)}>
        {text}
      </td>
    )
  }

  return (
    <section aria-labelledby={id} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 id={id} {...stylex.props(styles.title)}>
          {title}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.wrap)}>
        <table aria-labelledby={id} {...stylex.props(styles.table)}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" {...stylex.props(styles.th, c.kind === "number" ? styles.num : styles.left)}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} {...stylex.props(styles.tr)}>
                {columns.map((c, i) => cell(c, r, i))}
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
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 26, [PHONE]: 24 },
    color: "#15142A",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3 },
  title: { margin: 0, fontSize: 18, fontWeight: 450, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#5D5C70" },
  wrap: { overflowX: "auto", marginInline: -6, marginTop: -8, minWidth: 0 },
  /* Every row is a soft gray pill; the gaps between them come from border-spacing. */
  table: { width: "100%", borderCollapse: "separate", borderSpacing: "0 6px", fontSize: 14, fontVariantNumeric: "tabular-nums" },
  th: { paddingBlock: 4, paddingInline: 10, fontSize: 12, fontWeight: 400, color: "#5D5C70", whiteSpace: "nowrap" },
  tr: { backgroundColor: { default: "#F1F1F5", ":hover": "#E7E7EE" }, transitionProperty: "background-color", transitionDuration: "140ms" },
  td: { paddingBlock: 12, paddingInline: 10, fontWeight: 400, verticalAlign: "middle", whiteSpace: "nowrap" },
  first: { borderTopLeftRadius: 999, borderBottomLeftRadius: 999, paddingLeft: 18 },
  last: { borderTopRightRadius: 999, borderBottomRightRadius: 999, paddingRight: 18 },
  left: { textAlign: "left" },
  num: { textAlign: "right" },
  name: { fontSize: 14, fontWeight: 500 },
  muted: { color: "#5D5C70" },
  tag: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 24,
    paddingInline: 10,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  tag_positive: { backgroundColor: "#E3F2E8", color: "#2B7A4B" },
  tag_warning: { backgroundColor: "#FAEFD9", color: "#8F5E00" },
  tag_critical: { backgroundColor: "#E3EEFD", color: "#1D5FD0" },
  tag_neutral: { backgroundColor: "#FFFFFF", color: "#5D5C70" },
  dot: { width: 7, height: 7, flexShrink: 0, borderRadius: 999, boxSizing: "border-box" },
  dot_positive: { backgroundColor: "#33A065" },
  dot_warning: { backgroundColor: "#E5A23A" },
  dot_critical: { backgroundColor: "#2F7CF6" },
  dot_neutral: { borderWidth: 2, borderStyle: "solid", borderColor: "#8C8BA3" },
})
