import * as stylex from "@stylexjs/stylex"

import type { TableProps, TableStatus } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const TABLET = "@media (max-width: 640px)"

/**
 * A frosted glass card holding a row list in table form: rows 60px tall split by soft hairlines,
 * the first column bold, muted columns small, numbers in tabular figures. Status cells are small
 * pills; critical ones take the flame accent. On phones the muted columns drop out.
 */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.scroll)}>
        <table {...stylex.props(styles.table)}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" {...stylex.props(styles.th, c.kind === "number" && styles.right, c.kind === "muted" && styles.hideSmall)}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} {...stylex.props(styles.tr)}>
                {columns.map((c, i) => {
                  const v = r[c.key]
                  if (c.kind === "status") {
                    const tone: TableStatus = statusTone[String(v)] ?? "neutral"
                    return (
                      <td key={c.key} {...stylex.props(styles.td)}>
                        <span {...stylex.props(styles.tag, tone === "critical" && styles.strong, tone === "warning" && styles.off, tone === "positive" && styles.good)}>{v}</span>
                      </td>
                    )
                  }
                  return (
                    <td
                      key={c.key}
                      {...stylex.props(
                        styles.td,
                        i === 0 && styles.first,
                        c.kind === "number" && styles.num,
                        c.kind === "muted" && styles.muted,
                        c.kind === "muted" && styles.hideSmall,
                      )}
                    >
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
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    borderRadius: { default: 28, [PHONE]: 24 },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.6)",
    backgroundColor: "rgba(255,255,255,.5)",
    backdropFilter: "blur(28px) saturate(150%)",
    WebkitBackdropFilter: "blur(28px) saturate(150%)",
    color: "#1E1214",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3, minWidth: 0 },
  title: { margin: 0, fontSize: 19, fontWeight: 500, letterSpacing: "-0.005em", lineHeight: 1.25 },
  subtitle: { margin: 0, fontSize: 14, color: "#5E4A4C" },
  scroll: { overflowX: "auto", minWidth: 0, marginInline: -4, paddingInline: 4 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14 },
  th: { paddingBottom: 8, paddingInline: 8, fontSize: 12, fontWeight: 500, color: "#5E4A4C", textAlign: "start", whiteSpace: "nowrap" },
  right: { textAlign: "end" },
  tr: {
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(90,40,30,.09)",
    backgroundColor: { default: "transparent", ":hover": "rgba(255,255,255,.45)" },
  },
  td: { height: 60, paddingInline: 8, whiteSpace: "nowrap" },
  first: { fontSize: 15, fontWeight: 500, maxWidth: 220, overflow: "hidden", textOverflow: "ellipsis" },
  num: { textAlign: "end", fontVariantNumeric: "tabular-nums" },
  muted: { fontSize: 13, color: "#5E4A4C", fontVariantNumeric: "tabular-nums" },
  hideSmall: { display: { default: "table-cell", [TABLET]: "none" } },
  tag: {
    display: "inline-flex",
    alignItems: "center",
    height: 24,
    paddingInline: 10,
    boxSizing: "border-box",
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.55)",
    color: "#5E4A4C",
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  good: { backgroundColor: "#FFFFFF", color: "#1E1214" },
  strong: { backgroundColor: "#FF7A3D", color: "#1E1214" },
  off: { backgroundColor: "transparent", borderWidth: 1, borderStyle: "dashed", borderColor: "#8E7A7C", color: "#5E4A4C" },
})
