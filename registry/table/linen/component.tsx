import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Tick02Icon } from "@hugeicons/core-free-icons"

import type { TableProps, TableStatus } from "../_contract"

/**
 * A white card with the table running to its edges: plain sentence-case column names on one hairline,
 * roomy rows on softer hairlines, numbers right-aligned in tabular figures. Status wears one chip shape:
 * hatched for what needs action now, light blue for what needs a look soon, gray for the rest, and a
 * tick on gray for done. No green, amber or red.
 */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const last = columns.length - 1
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.title)}>{title}</h2>
        <p {...stylex.props(s.subtitle)}>{subtitle}</p>
      </header>
      <div {...stylex.props(s.wrap)} tabIndex={0} role="region" aria-label={title}>
        <table {...stylex.props(s.table)}>
          <thead>
            <tr>
              {columns.map((c, i) => (
                <th key={c.key} scope="col" {...stylex.props(s.th, i === 0 && s.first, i === last && s.last, c.kind === "number" && s.num)}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} {...stylex.props(s.row)}>
                {columns.map((c, i) => {
                  const v = r[c.key]
                  const text = v === undefined ? "" : String(v)
                  return (
                    <td
                      key={c.key}
                      {...stylex.props(s.td, i === 0 && s.first, i === 0 && s.strong, i === last && s.last, c.kind === "number" && s.num, c.kind === "muted" && s.muted)}
                    >
                      {c.kind === "status" ? <Status tone={statusTone[text] ?? "neutral"}>{text}</Status> : text}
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

function Status({ tone, children }: { tone: TableStatus; children: string }) {
  return (
    <span {...stylex.props(s.chip, tone === "critical" ? s.over : tone === "warning" ? s.soon : tone === "positive" ? s.done : s.later)}>
      {tone === "positive" ? <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={1.8} color="currentColor" aria-hidden /> : null}
      {children}
    </span>
  )
}

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    boxSizing: "border-box",
    minWidth: 0,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.075)",
    backgroundColor: "#FFFFFF",
    color: "#2A3342",
    fontFamily: "inherit",
    overflow: "hidden",
  },
  head: { display: "flex", flexDirection: "column", gap: 2, paddingTop: 18, paddingInline: 20, paddingBottom: 14 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, color: "#2A3342", letterSpacing: "-0.01em", lineHeight: 1.3 },
  subtitle: { margin: 0, fontSize: 12.5, color: "#6E7480", lineHeight: 1.4 },
  wrap: { overflowX: "auto", minWidth: 0, scrollbarWidth: "thin", outline: { default: "none", ":focus-visible": "2px solid rgba(29,81,141,0.35)" }, outlineOffset: -2 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  th: {
    textAlign: "start",
    fontSize: 12,
    fontWeight: 500,
    color: "#6E7480",
    paddingBlock: 10,
    paddingInline: 10,
    whiteSpace: "nowrap",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(42,51,66,0.075)",
  },
  td: {
    paddingBlock: 12,
    paddingInline: 10,
    whiteSpace: "nowrap",
    verticalAlign: "middle",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(42,51,66,0.04)",
  },
  row: { backgroundColor: { default: "transparent", ":hover": "rgba(29,81,141,0.03)" } },
  first: { paddingInlineStart: 20 },
  last: { paddingInlineEnd: 20 },
  num: { textAlign: "end", fontVariantNumeric: "tabular-nums" },
  muted: { color: "#5E6673", fontVariantNumeric: "tabular-nums" },
  strong: { fontWeight: 500 },
  chip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    paddingBlock: 3,
    paddingInline: 8,
    borderRadius: 7,
    fontSize: 12,
    lineHeight: 1.35,
    whiteSpace: "nowrap",
  },
  over: {
    color: "#2A3342",
    fontWeight: 600,
    backgroundColor: "rgba(29,81,141,0.07)",
    backgroundImage: "repeating-linear-gradient(135deg, rgba(29,81,141,0.12) 0 1px, transparent 1px 6px)",
  },
  soon: { color: "#2A3342", fontWeight: 500, backgroundColor: "#EAF2FE" },
  later: { color: "#2A3342", backgroundColor: "#F4F4F5" },
  done: { color: "#5E6673", backgroundColor: "#F4F4F5" },
})
