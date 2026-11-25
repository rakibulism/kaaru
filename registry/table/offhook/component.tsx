import * as stylex from "@stylexjs/stylex"

import type { TableColumn, TableProps, TableStatus } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * Rows on one white tile inside the warm tray, split by soft hairlines and tall enough to tap.
 * The first column reads as the record's name; statuses are small pills whose dot changes shape
 * by tone (filled, ring, square) so the state never rests on color alone.
 */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const cell = (c: TableColumn, v: string | number | undefined, first: boolean) => {
    if (c.kind === "status") {
      const tone: TableStatus = statusTone[String(v)] ?? "neutral"
      return (
        <span {...stylex.props(styles.pill, styles[`${tone}Pill`])}>
          <span aria-hidden {...stylex.props(styles.dot, styles[`${tone}Dot`])} />
          {v}
        </span>
      )
    }
    return <span {...stylex.props(first && styles.first)}>{v}</span>
  }
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.tile)}>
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
              <tr key={r.id} {...stylex.props(styles.tr)}>
                {columns.map((c, i) => (
                  <td
                    key={c.key}
                    {...stylex.props(
                      styles.td,
                      c.kind === "number" && styles.num,
                      c.kind === "muted" && styles.muted,
                    )}
                  >
                    {cell(c, r[c.key], i === 0)}
                  </td>
                ))}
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
    backgroundColor: "#F8F7F3",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    borderRadius: { default: 28, [PHONE]: 24 },
    color: "#141312",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3, minWidth: 0 },
  title: { margin: 0, fontSize: 19, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.2 },
  lede: { margin: 0, fontSize: 13, color: "#5F5D57" },
  tile: { minWidth: 0, overflowX: "auto", paddingInline: 16, paddingBlock: 4, borderRadius: 18, backgroundColor: "#FFFFFF" },
  table: { width: "100%", minWidth: 520, borderCollapse: "collapse", fontSize: 14 },
  th: {
    paddingBlock: 12,
    paddingInlineEnd: 12,
    textAlign: "left",
    fontSize: 12,
    fontWeight: 500,
    color: "#5F5D57",
    whiteSpace: "nowrap",
  },
  right: { textAlign: "right", paddingInlineEnd: 0 },
  tr: {},
  td: {
    height: 60,
    paddingBlock: 8,
    paddingInlineEnd: 12,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#ECEAE4",
    whiteSpace: "nowrap",
    verticalAlign: "middle",
  },
  first: { fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  num: { textAlign: "right", paddingInlineEnd: 0, fontVariantNumeric: "tabular-nums" },
  muted: { color: "#5F5D57", fontVariantNumeric: "tabular-nums" },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 26,
    paddingInline: 10,
    boxSizing: "border-box",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  positivePill: { backgroundColor: "#E1EDDF", color: "#2F6B3A" },
  warningPill: { backgroundColor: "transparent", color: "#141312", borderWidth: 1, borderStyle: "solid", borderColor: "#E2E0D9" },
  criticalPill: { backgroundColor: "#F8E1DB", color: "#C2321E" },
  neutralPill: { backgroundColor: "#EDECE7", color: "#5F5D57" },
  dot: { width: 7, height: 7, flexShrink: 0, boxSizing: "border-box", borderRadius: 999 },
  positiveDot: { backgroundColor: "#2F6B3A" },
  warningDot: { borderWidth: 2, borderStyle: "solid", borderColor: "#141312", backgroundColor: "transparent" },
  criticalDot: { borderRadius: 2, backgroundColor: "#C2321E" },
  neutralDot: { backgroundColor: "#A09D95" },
})
