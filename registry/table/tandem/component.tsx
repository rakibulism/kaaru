import type { ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TableProps, TableStatus } from "../_contract"

/** A status in a pill whose fill and dot shape carry the tone: lime round, yellow ring, violet square, outline for neutral. */
function Tag({ tone, children }: { tone: TableStatus; children: ReactNode }) {
  return (
    <span {...stylex.props(s.tag, s[tone])}>
      <span aria-hidden {...stylex.props(s.dot, s[`${tone}Dot`])} />
      {children}
    </span>
  )
}

/** Hairline rows in a gray tile: muted 13px headers, 15px tabular cells, statuses as graded pills. */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const last = columns.length - 1
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.h2)}>{title}</h2>
        <p {...stylex.props(s.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(s.scroll)}>
        <table {...stylex.props(s.table)}>
          <thead>
            <tr>
              {columns.map((c, i) => (
                <th key={c.key} scope="col" {...stylex.props(s.th, c.kind === "number" && s.num, i === 0 && s.first, i === last && s.last)}>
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
                  return (
                    <td
                      key={c.key}
                      {...stylex.props(s.td, c.kind === "number" && s.num, c.kind === "muted" && s.muted, i === 0 && s.first, i === 0 && s.name, i === last && s.last)}
                    >
                      {c.kind === "status" ? <Tag tone={statusTone[String(v)] ?? "neutral"}>{v}</Tag> : v}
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

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    minWidth: 0,
    padding: 22,
    backgroundColor: "#E8E7EE",
    borderRadius: 16,
    color: "#0B0B0F",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "grid", gap: 2 },
  h2: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 14, color: "#5E5D63" },
  scroll: { position: "relative", overflowX: "auto", marginInline: -4, paddingInline: 4 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 15, fontVariantNumeric: "tabular-nums" },
  th: {
    paddingBlock: 10,
    paddingInline: 10,
    textAlign: "left",
    fontSize: 13,
    fontWeight: 400,
    color: "#5E5D63",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#DCDBE2",
    whiteSpace: "nowrap",
  },
  td: {
    paddingBlock: 13,
    paddingInline: 10,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#DCDBE2",
    verticalAlign: "middle",
    whiteSpace: "nowrap",
  },
  num: { textAlign: "right" },
  first: { paddingLeft: 0 },
  last: { paddingRight: 0 },
  name: { fontWeight: 500, color: "#0B0B0F" },
  muted: { color: "#5E5D63" },
  tag: { display: "inline-flex", alignItems: "center", gap: 6, height: 26, paddingInline: 10, borderRadius: 999, fontSize: 14, whiteSpace: "nowrap" },
  positive: { backgroundColor: "#90FF00", color: "#0B0B0F" },
  warning: { backgroundColor: "#FFCB2E", color: "#0B0B0F" },
  critical: { backgroundColor: "#7000FF", color: "#FFFFFF" },
  neutral: { backgroundColor: "transparent", color: "#0B0B0F", borderWidth: 1, borderStyle: "solid", borderColor: "#D6D5DD" },
  dot: { width: 7, height: 7, flexShrink: 0, borderRadius: 999 },
  positiveDot: { backgroundColor: "#0B0B0F" },
  warningDot: { borderWidth: 1.5, borderStyle: "solid", borderColor: "#0B0B0F" },
  criticalDot: { backgroundColor: "#FFFFFF", borderRadius: 1 },
  neutralDot: { backgroundColor: "#A3A2AA" },
})
