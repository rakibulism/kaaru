import * as stylex from "@stylexjs/stylex"

import type { TableProps, TableStatus } from "../_contract"

/** The leaderboard: a white tile in the tray holding a quiet table; numbers right-aligned, status as small pills. */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.scroll)} tabIndex={0} role="region" aria-label={title}>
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
            {rows.map((r) => (
              <tr key={r.id}>
                {columns.map((c, ci) => {
                  const v = String(r[c.key] ?? "")
                  if (c.kind === "status") {
                    const tone: TableStatus = statusTone[v] ?? "neutral"
                    return (
                      <td key={c.key} {...stylex.props(styles.td)}>
                        <span {...stylex.props(styles.pill, styles[tone])}>
                          <span aria-hidden {...stylex.props(styles.dot, styles[`${tone}Dot`])} />
                          {v}
                        </span>
                      </td>
                    )
                  }
                  return (
                    <td key={c.key} {...stylex.props(styles.td, ci === 0 && styles.name, c.kind === "number" && styles.right, c.kind === "number" && styles.num, c.kind === "muted" && styles.muted)}>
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
    gap: 16,
    minWidth: 0,
    padding: 22,
    backgroundColor: "#F9FAFC",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    borderRadius: 28,
    color: "#0B0D0E",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#5F646C" },
  scroll: { overflowX: "auto", paddingBlock: 6, paddingInline: 12, borderRadius: 20, backgroundColor: "#FFFFFF", outlineOffset: 2 },
  table: { width: "100%", minWidth: 520, borderCollapse: "collapse", fontSize: 14 },
  th: {
    paddingBlock: 10,
    paddingInline: 10,
    fontSize: 12,
    fontWeight: 400,
    color: "#5F646C",
    textAlign: "left",
    whiteSpace: "nowrap",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#E3E6EB",
  },
  td: {
    paddingBlock: 12,
    paddingInline: 10,
    textAlign: "left",
    whiteSpace: "nowrap",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#EDEFF3",
  },
  right: { textAlign: "right" },
  name: { fontWeight: 500 },
  num: { fontVariantNumeric: "tabular-nums" },
  muted: { color: "#5F646C" },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontSize: 12,
    paddingBlock: 3,
    paddingInline: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E3E6EB",
    color: "#5F646C",
  },
  positive: { color: "#0B0D0E" },
  warning: { color: "#0B0D0E" },
  critical: { backgroundColor: "#0B0D0E", borderColor: "#0B0D0E", color: "#FFFFFF" },
  neutral: {},
  dot: { width: 7, height: 7, borderRadius: 999, flexShrink: 0 },
  positiveDot: { backgroundColor: "#C3FF00", borderWidth: 1, borderStyle: "solid", borderColor: "#0B0D0E" },
  warningDot: { backgroundColor: "#F04820" },
  criticalDot: { backgroundColor: "#F04820" },
  neutralDot: { borderWidth: 1.5, borderStyle: "solid", borderColor: "#9AA0A8" },
})
