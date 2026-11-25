import * as stylex from "@stylexjs/stylex"

import type { TableProps, TableStatus } from "../_contract"

/**
 * Rows on a paper card: small muted headers over a hairline, medium first column, right-aligned
 * tabular numbers, and status as a white pill whose dot shape carries the tone.
 */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.headText)}>
        <h2 {...stylex.props(s.title)}>{title}</h2>
        <p {...stylex.props(s.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(s.scroll)}>
        <table {...stylex.props(s.table)}>
          <caption {...stylex.props(s.sr)}>{title}</caption>
          <thead>
            <tr>
              {columns.map((c, i) => (
                <th key={c.key} scope="col" {...stylex.props(s.th, c.kind === "number" && s.num, i === 0 && s.first, i === columns.length - 1 && s.last)}>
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
                  const edge = [i === 0 && s.first, i === columns.length - 1 && s.last]
                  if (i === 0)
                    return (
                      <th key={c.key} scope="row" {...stylex.props(s.td, s.name, ...edge)}>
                        {v}
                      </th>
                    )
                  if (c.kind === "status") {
                    const tone: TableStatus = statusTone[String(v)] ?? "neutral"
                    return (
                      <td key={c.key} {...stylex.props(s.td, ...edge)}>
                        <span {...stylex.props(s.tag)}>
                          <span aria-hidden {...stylex.props(s.dot, s[tone])} />
                          {v}
                        </span>
                      </td>
                    )
                  }
                  return (
                    <td key={c.key} {...stylex.props(s.td, c.kind === "number" && s.num, c.kind === "muted" && s.muted, ...edge)}>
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

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 20,
    borderRadius: 22,
    backgroundColor: "#F9FAFA",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E8EDED",
    color: "#0E1515",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#556265" },
  scroll: { position: "relative", overflowX: "auto", marginInline: -4, paddingInline: 4 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14, fontVariantNumeric: "tabular-nums" },
  th: {
    paddingBlock: 8,
    paddingInline: 8,
    textAlign: "left",
    fontSize: 12,
    fontWeight: 400,
    color: "#556265",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#E8EDED",
    whiteSpace: "nowrap",
  },
  td: {
    paddingBlock: 12,
    paddingInline: 8,
    textAlign: "left",
    fontWeight: 400,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#E8EDED",
    verticalAlign: "middle",
    whiteSpace: "nowrap",
  },
  name: { fontWeight: 500, color: "#0E1515" },
  num: { textAlign: "right" },
  muted: { color: "#556265" },
  first: { paddingLeft: 0 },
  last: { paddingRight: 0 },
  tag: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 24,
    paddingInline: 10,
    borderRadius: 999,
    backgroundColor: "#F9FAFA",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#DCE3E3",
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
    color: "#0E1515",
  },
  dot: { width: 7, height: 7, flexShrink: 0 },
  positive: { borderRadius: 999, backgroundColor: "#327341" },
  warning: { borderRadius: 1, backgroundColor: "#E08414", transform: "rotate(45deg) scale(.9)" },
  critical: { borderRadius: 1, backgroundColor: "#F04452" },
  neutral: { borderRadius: 999, borderWidth: 1.5, borderStyle: "solid", borderColor: "#B9C3C5" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
