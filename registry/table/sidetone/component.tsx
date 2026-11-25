import * as stylex from "@stylexjs/stylex"

import type { TableColumn, TableProps, TableRow } from "../_contract"

/** Hairline rows on a charcoal card; numbers right-aligned, out-of-range values in coral. */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const cell = (c: TableColumn, r: TableRow, i: number) => {
    const v = r[c.key]
    const tone = c.kind === "status" ? statusTone[String(v)] : undefined
    const st = [
      styles.td,
      (c.kind === "number" || c.kind === "status") && styles.right,
      c.kind === "muted" && styles.muted,
      c.kind === "number" && styles.num,
      tone === "positive" && styles.good,
      tone === "warning" && styles.warn,
      tone === "critical" && styles.bad,
      tone === "neutral" && styles.muted,
      tone && tone !== "neutral" && styles.flag,
    ]
    if (i === 0)
      return (
        <th key={c.key} scope="row" {...stylex.props(...st, styles.first)}>
          {v}
        </th>
      )
    return (
      <td key={c.key} {...stylex.props(...st)}>
        {v}
      </td>
    )
  }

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
              {columns.map((c, i) => (
                <th key={c.key} scope="col" {...stylex.props(styles.th, i > 0 && (c.kind === "number" || c.kind === "status") && styles.right)}>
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
    gap: 20,
    minWidth: 0,
    padding: 24,
    backgroundColor: "#222222",
    backgroundImage: "radial-gradient(90% 70% at 0% 100%, rgba(215,255,0,0.07), transparent 70%)",
    borderRadius: 28,
    color: "#ffffff",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 14, color: "#9e9e9e" },
  scroll: { overflowX: "auto", marginInline: -4, minWidth: 0 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14 },
  th: {
    paddingInline: 10,
    paddingBottom: 10,
    fontSize: 12,
    fontWeight: 400,
    color: "#9e9e9e",
    textAlign: "left",
    whiteSpace: "nowrap",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(255,255,255,0.10)",
  },
  tr: { borderBottomWidth: { default: 1, ":last-child": 0 }, borderBottomStyle: "solid", borderBottomColor: "rgba(255,255,255,0.06)" },
  td: { paddingInline: 10, paddingBlock: 12, textAlign: "left", whiteSpace: "nowrap", fontWeight: 400 },
  first: { fontWeight: 500 },
  right: { textAlign: "right" },
  num: { fontVariantNumeric: "tabular-nums" },
  muted: { color: "#9e9e9e" },
  flag: { fontWeight: 500 },
  good: { color: "#d7ff00" },
  warn: { color: "#ffc247" },
  bad: { color: "#ff7a6b" },
})
