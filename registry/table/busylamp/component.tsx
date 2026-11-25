import * as stylex from "@stylexjs/stylex"

import type { TableProps, TableStatus } from "../_contract"

/** White card table: mono uppercase headers, bold first column, pill status tags; rows in trouble get a rose wash. */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const i = title.indexOf(" ")
  const head = i < 0 ? title : title.slice(0, i)
  const rest = i < 0 ? "" : title.slice(i)
  const statusKey = columns.find((c) => c.kind === "status")?.key
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 {...stylex.props(styles.title)}>
            {head}
            {rest ? <span {...stylex.props(styles.rest)}>{rest}</span> : null}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        <span {...stylex.props(styles.live)}>
          <span aria-hidden {...stylex.props(styles.lamp, styles.lampOn)} />
          Live
        </span>
      </header>
      <div {...stylex.props(styles.wrap)}>
        <table {...stylex.props(styles.table)}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" {...stylex.props(styles.th, c.kind === "number" && styles.num)}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const under = statusKey ? statusTone[String(r[statusKey])] === "critical" : false
              return (
                <tr key={r.id} {...stylex.props(under && styles.under)}>
                  {columns.map((c, ci) => {
                    const v = r[c.key]
                    const cell =
                      c.kind === "status" ? (
                        <Status text={String(v)} tone={statusTone[String(v)] ?? "neutral"} />
                      ) : (
                        v
                      )
                    return ci === 0 ? (
                      <th key={c.key} scope="row" {...stylex.props(styles.td, styles.first)}>
                        {cell}
                      </th>
                    ) : (
                      <td key={c.key} {...stylex.props(styles.td, c.kind === "number" && styles.num, c.kind === "muted" && styles.muted)}>
                        {cell}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function Status({ text, tone }: { text: string; tone: TableStatus }) {
  return (
    <span {...stylex.props(styles.tag, styles[tone])}>
      {tone === "warning" ? <span aria-hidden {...stylex.props(styles.lamp, styles.lampWarn)} /> : null}
      {text}
    </span>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 24,
    borderRadius: 28,
    backgroundColor: "#FAFAFA",
    color: "#111214",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 },
  titles: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 20, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em", textWrap: "balance" },
  rest: { color: "#5D5F66", fontWeight: 500 },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5D5F66" },
  live: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    flexShrink: 0,
    height: 22,
    paddingInline: 9,
    borderRadius: 999,
    backgroundColor: "#E4F24A",
    fontSize: 11.5,
    fontWeight: 700,
  },
  lamp: { display: "inline-block", flexShrink: 0, width: 6, height: 6, borderRadius: "50%" },
  lampOn: { backgroundColor: "#2CD74B" },
  lampWarn: { width: 7, height: 7, backgroundColor: "#F5A524" },
  wrap: { overflowX: "auto", marginInline: -8 },
  table: { width: "100%", borderCollapse: "separate", borderSpacing: 0, fontSize: 14 },
  th: {
    textAlign: "left",
    fontFamily: '"Geist Mono", ui-monospace, Menlo, monospace',
    fontSize: 10.5,
    fontWeight: 500,
    letterSpacing: "0.07em",
    textTransform: "uppercase",
    color: "#5D5F66",
    paddingBlock: 8,
    paddingInline: 8,
    lineHeight: 1.3,
    verticalAlign: "bottom",
    whiteSpace: "nowrap",
  },
  num: { textAlign: "right", fontVariantNumeric: "tabular-nums" },
  under: { backgroundColor: "#FDE6EA" },
  td: {
    paddingBlock: 10,
    paddingInline: 8,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#EAEBED",
    whiteSpace: "nowrap",
    verticalAlign: "middle",
    fontWeight: 400,
  },
  first: { textAlign: "left", fontSize: 14.5, fontWeight: 700, borderTopLeftRadius: 14, borderBottomLeftRadius: 14 },
  muted: { color: "#5D5F66" },
  tag: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 22,
    paddingInline: 9,
    borderRadius: 999,
    fontSize: 11.5,
    fontWeight: 700,
    letterSpacing: "0.01em",
    whiteSpace: "nowrap",
    color: "#111214",
  },
  positive: { backgroundColor: "#E4F24A" },
  warning: { backgroundColor: "#F0F0F1" },
  critical: { backgroundColor: "#FA9687" },
  neutral: { backgroundColor: "#F0F0F1" },
})
