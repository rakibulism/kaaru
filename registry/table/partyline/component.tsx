import * as stylex from "@stylexjs/stylex"

import type { TableProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * A dark card whose rows are rounded field pills with a faint header above.
 * On phones it turns into stacked rows: the first column as the title, the rest as one quiet line.
 */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const [lead, ...rest] = columns
  const numberCol = [...columns].reverse().find((c) => c.kind === "number")
  const subCols = rest.filter((c) => c !== numberCol)

  const chip = (v: string | number) => {
    const tone = statusTone[String(v)] ?? "neutral"
    return <span {...stylex.props(styles.chip, styles[tone])}>{v}</span>
  }

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>

      <ul aria-label={title} {...stylex.props(styles.rows)}>
        {rows.map((r) => (
          <li key={r.id} {...stylex.props(styles.row)}>
            <span {...stylex.props(styles.rowMain)}>
              <span {...stylex.props(styles.rowTitle)}>{lead ? r[lead.key] : null}</span>
              <span {...stylex.props(styles.rowSub)}>{subCols.filter((c) => c.kind !== "status").map((c) => r[c.key]).join(" · ")}</span>
            </span>
            <span {...stylex.props(styles.rowEnd)}>
              {numberCol ? <span {...stylex.props(styles.rowValue)}>{r[numberCol.key]}</span> : null}
              {subCols.filter((c) => c.kind === "status").map((c) => (
                <span key={c.key}>{chip(r[c.key])}</span>
              ))}
            </span>
          </li>
        ))}
      </ul>

      <div {...stylex.props(styles.scroll)} tabIndex={0} role="region" aria-label={`${title} table`}>
        <table {...stylex.props(styles.table)}>
          <thead>
            <tr>
              {columns.map((c, i) => (
                <th key={c.key} scope="col" {...stylex.props(styles.th, (i === 0 || c.kind === "status" || c.kind === "text" || !c.kind) && styles.left, i === 0 && styles.first)}>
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
                  const st = [styles.td, c.kind !== "number" && styles.left, c.kind === "muted" && styles.muted, i === 0 && styles.who]
                  if (i === 0)
                    return (
                      <th key={c.key} scope="row" {...stylex.props(...st)}>
                        {v}
                      </th>
                    )
                  return (
                    <td key={c.key} {...stylex.props(...st)}>
                      {c.kind === "status" ? chip(v) : v}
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
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    padding: { default: 24, "@media (max-width: 640px)": 18 },
    backgroundColor: "#141316",
    borderRadius: 28,
    color: "#F5F4F2",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#A6A3AB", fontWeight: 300 },
  rows: { listStyle: "none", margin: 0, padding: 0, display: { default: "none", [PHONE]: "grid" }, gap: 6 },
  row: { display: "flex", alignItems: "center", gap: 12, minHeight: 64, boxSizing: "border-box", paddingBlock: 10, paddingInline: 14, borderRadius: 22, backgroundColor: "#222021" },
  rowMain: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1 },
  rowTitle: { fontSize: 16, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  rowSub: { fontSize: 13, color: "#A6A3AB", fontWeight: 300, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  rowEnd: { display: "grid", justifyItems: "end", gap: 4, flexShrink: 0 },
  rowValue: { fontSize: 22, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" },
  scroll: { display: { default: "block", [PHONE]: "none" }, position: "relative", overflowX: "auto", outline: "none" },
  table: { width: "100%", minWidth: 560, fontSize: 14, borderCollapse: "separate", borderSpacing: "0 6px", marginBlock: -6 },
  th: { paddingBlock: 6, paddingInline: 12, fontSize: 12, fontWeight: 400, color: "#8A8790", textAlign: "right", whiteSpace: "nowrap" },
  left: { textAlign: "left" },
  first: { paddingLeft: 18 },
  td: {
    paddingBlock: 12,
    paddingInline: 12,
    backgroundColor: "#222021",
    textAlign: "right",
    whiteSpace: "nowrap",
    fontWeight: 400,
    fontVariantNumeric: "tabular-nums",
    ":first-child": { borderTopLeftRadius: 999, borderBottomLeftRadius: 999, paddingLeft: 18 },
    ":last-child": { borderTopRightRadius: 999, borderBottomRightRadius: 999, paddingRight: 18 },
  },
  who: { fontWeight: 500 },
  muted: { color: "#A6A3AB", fontWeight: 300 },
  chip: {
    display: "inline-flex",
    alignItems: "center",
    height: 26,
    paddingInline: 10,
    boxSizing: "border-box",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  positive: { backgroundColor: "#6ECC64", color: "#0B0A0D" },
  warning: { backgroundColor: "transparent", borderWidth: 1, borderStyle: "solid", borderColor: "#F2C14E", color: "#F2C14E" },
  critical: { backgroundColor: "#F2C14E", color: "#0B0A0D" },
  neutral: { backgroundColor: "transparent", borderWidth: 1, borderStyle: "solid", borderColor: "#3A383D", color: "#A6A3AB" },
})
