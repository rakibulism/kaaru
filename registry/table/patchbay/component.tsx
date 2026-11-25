import * as stylex from "@stylexjs/stylex"

import type { TableColumn, TableProps, TableRow, TableStatus } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * A soft pink-wash tile with an open table: hairline rows, light gray headers, thin numbers, no boxes.
 * Critical statuses wear a filled red chip. On phones the rows fold into two-line entries.
 */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const cut = title.indexOf(" ")
  const first = cut < 0 ? title : title.slice(0, cut)
  const rest = cut < 0 ? "" : title.slice(cut + 1)
  const [lead, ...others] = columns
  const statusCol = others.find((c) => c.kind === "status")
  const numberCol = [...others].reverse().find((c) => c.kind === "number")
  const detailCols = others.filter((c) => c !== statusCol && c !== numberCol)

  const status = (value: string | number) => {
    const tone: TableStatus = statusTone[String(value)] ?? "neutral"
    return <span {...stylex.props(styles.status, chips[tone])}>{value}</span>
  }
  const cell = (col: TableColumn, row: TableRow) => (col.kind === "status" ? status(row[col.key]) : row[col.key])

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span>{first}</span>
          {rest ? <span {...stylex.props(styles.second)}> {rest}</span> : null}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>

      <div tabIndex={0} role="region" aria-label={title} {...stylex.props(styles.scroll, styles.desktop)}>
        <table {...stylex.props(styles.table)}>
          <thead>
            <tr>
              {columns.map((col, i) => (
                <th
                  key={col.key}
                  scope="col"
                  {...stylex.props(styles.th, col.kind === "number" && styles.num, i === 0 && styles.first, i === columns.length - 1 && styles.last)}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                {columns.map((col, i) => (
                  <td
                    key={col.key}
                    {...stylex.props(
                      styles.td,
                      i === 0 && styles.name,
                      col.kind === "number" && styles.num,
                      col.kind === "muted" && styles.muted,
                      i === 0 && styles.first,
                      i === columns.length - 1 && styles.last,
                    )}
                  >
                    {cell(col, row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul {...stylex.props(styles.phone)}>
        {rows.map((row) => (
          <li key={row.id} {...stylex.props(styles.row)}>
            <span {...stylex.props(styles.who)}>
              <span {...stylex.props(styles.strong)}>{lead ? row[lead.key] : null}</span>
              <span {...stylex.props(styles.mutedSm)}>{detailCols.map((c) => row[c.key]).join(" · ")}</span>
            </span>
            <span {...stylex.props(styles.money)}>
              {numberCol ? <span {...stylex.props(styles.strong)}>{row[numberCol.key]}</span> : null}
              {statusCol ? status(row[statusCol.key]) : null}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

const chips = stylex.create({
  critical: { height: 24, paddingInline: 9, borderRadius: 999, backgroundColor: "#C2332E", color: "#FFFFFF", fontSize: 12, fontWeight: 500 },
  warning: { height: 24, paddingInline: 9, borderRadius: 999, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(20,19,22,.22)", fontSize: 12 },
  positive: {},
  neutral: { color: "#66626C" },
})

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    boxSizing: "border-box",
    padding: { default: 24, [PHONE]: 20 },
    borderRadius: 22,
    overflow: "hidden",
    color: "#141316",
    fontFamily: "inherit",
    backgroundColor: "#FDE3E7",
    backgroundImage: "linear-gradient(150deg, #FBE9EB 0%, #FDE3E7 45%, #EBDDF1 100%)",
  },
  head: { display: "grid", gap: 6 },
  title: { margin: 0, display: "grid", fontSize: { default: 22, [PHONE]: 21 }, fontWeight: 400, lineHeight: 1.08, letterSpacing: "-0.01em" },
  second: { color: "#66626C" },
  lede: { margin: 0, fontSize: 13, color: "#66626C", lineHeight: 1.4 },
  desktop: { display: { default: "block", [PHONE]: "none" } },
  phone: { margin: 0, padding: 0, listStyle: "none", display: { default: "none", [PHONE]: "grid" } },
  scroll: { position: "relative", overflowX: "auto", marginInline: -4, paddingInline: 4, outlineColor: "#D42E74", outlineOffset: 2 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 15, fontVariantNumeric: "tabular-nums" },
  th: {
    paddingBlock: 10,
    paddingInline: 12,
    textAlign: "left",
    fontSize: 12,
    fontWeight: 400,
    color: "#66626C",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(20,19,22,.1)",
    whiteSpace: "nowrap",
  },
  td: {
    paddingBlock: 14,
    paddingInline: 12,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(20,19,22,.06)",
    verticalAlign: "middle",
    whiteSpace: "nowrap",
  },
  num: { textAlign: "right" },
  first: { paddingLeft: 0 },
  last: { paddingRight: 0 },
  name: { fontSize: 16, fontWeight: 400 },
  muted: { color: "#66626C" },
  status: { display: "inline-flex", alignItems: "center", boxSizing: "border-box", fontSize: 14, whiteSpace: "nowrap" },
  row: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) auto",
    alignItems: "center",
    gap: 12,
    minHeight: 60,
    paddingBlock: 8,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(20,19,22,.07)",
  },
  who: { display: "grid", gap: 3, minWidth: 0 },
  money: { display: "grid", gap: 3, justifyItems: "end", fontVariantNumeric: "tabular-nums" },
  strong: { fontSize: 16, fontWeight: 400 },
  mutedSm: { fontSize: 12, color: "#66626C", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
})
