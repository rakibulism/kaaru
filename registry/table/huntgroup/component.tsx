"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TableProps, TableStatus } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** The black band: sortable rows on near-black, a lime or coral flag on each row, tinted status pills. */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 } | null>(null)
  const statusKey = columns.find((c) => c.kind === "status")?.key
  const toneOf = (row: (typeof rows)[number]): TableStatus => (statusKey ? statusTone[String(row[statusKey])] ?? "neutral" : "neutral")

  const sorted = sort
    ? [...rows].sort((a, b) => {
        const x = a[sort.key]
        const y = b[sort.key]
        return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "en-US", { numeric: true })) * sort.dir
      })
    : rows
  const by = (key: string) => setSort((s) => ({ key, dir: s?.key === key ? (s.dir === 1 ? -1 : 1) : -1 }))
  const [first, ...rest] = title.split(" ")

  return (
    <section aria-label={title} {...stylex.props(styles.band)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span>{first}</span>
          {rest.length ? <span {...stylex.props(styles.titleRest)}> {rest.join(" ")}</span> : null}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.tableWrap)}>
        <table {...stylex.props(styles.table)}>
          <thead>
            <tr>
              {columns.map((c) => {
                const on = sort?.key === c.key
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={on ? (sort.dir === 1 ? "ascending" : "descending") : "none"}
                    {...stylex.props(styles.th, c.kind === "number" && styles.num)}
                  >
                    <button type="button" onClick={() => by(c.key)} {...stylex.props(styles.sortBtn, c.kind === "number" && styles.sortBtnNum)}>
                      {c.label}
                      <span aria-hidden="true" {...stylex.props(styles.sortIcon, on && styles.sortOn)}>
                        {on ? (sort.dir === 1 ? "↑" : "↓") : "↕"}
                      </span>
                    </button>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => {
              const tone = toneOf(row)
              const hot = tone === "critical" || tone === "warning"
              return (
                <tr key={row.id} {...stylex.props(styles.tr)}>
                  {columns.map((c, i) => {
                    const value = row[c.key]
                    const text = typeof value === "number" ? value.toLocaleString("en-US") : value
                    if (i === 0) {
                      return (
                        <th key={c.key} scope="row" {...stylex.props(styles.td, styles.nameCell)}>
                          <span {...stylex.props(styles.name)}>
                            <span aria-hidden="true" {...stylex.props(styles.flag, hot && styles.flagOn)} />
                            {text}
                          </span>
                        </th>
                      )
                    }
                    if (c.kind === "status") {
                      const t: TableStatus = statusTone[String(value)] ?? "neutral"
                      return (
                        <td key={c.key} {...stylex.props(styles.td)}>
                          <span {...stylex.props(styles.pill, styles[t])}>{text}</span>
                        </td>
                      )
                    }
                    return (
                      <td key={c.key} {...stylex.props(styles.td, c.kind === "number" && styles.num, c.kind === "muted" && styles.muted)}>
                        {text}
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

const styles = stylex.create({
  band: {
    position: "relative",
    minWidth: 0,
    boxSizing: "border-box",
    paddingBlock: { default: 36, [PHONE]: 24 },
    paddingInline: { default: 28, [PHONE]: 16 },
    borderRadius: { default: 40, [PHONE]: 30 },
    backgroundColor: "#101010",
    color: "#F2F2F2",
    overflow: "hidden",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 4, marginBottom: 16 },
  title: { margin: 0, fontSize: { default: 22, [PHONE]: 20 }, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.15, color: "#F2F2F2" },
  titleRest: { color: "#6E6E6E" },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#A6A6A6" },
  tableWrap: { overflowX: "auto", minWidth: 0, scrollbarWidth: "thin", scrollbarColor: "#2B2B2B transparent" },
  table: { width: "100%", minWidth: 520, fontSize: 14, borderCollapse: "separate", borderSpacing: 0 },
  th: { textAlign: "left", paddingBottom: 10, paddingInline: 8, color: "#A6A6A6", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" },
  num: { textAlign: "right", fontVariantNumeric: "tabular-nums" },
  sortBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    minHeight: 36,
    paddingInline: 8,
    marginInline: -8,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#1B1B1B" },
    color: "inherit",
    font: "inherit",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
    outlineColor: "#EDF25C",
    outlineOffset: 0,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
  },
  sortBtnNum: { flexDirection: "row-reverse" },
  sortIcon: { opacity: 0.45 },
  sortOn: { opacity: 1, color: "#EDF25C" },
  tr: { backgroundColor: { default: "transparent", ":hover": "#1B1B1B" } },
  td: {
    paddingBlock: 14,
    paddingInline: 8,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#2B2B2B",
    whiteSpace: "nowrap",
    color: "#F2F2F2",
  },
  nameCell: { textAlign: "left", fontWeight: 500 },
  name: { display: "inline-flex", alignItems: "center", gap: 10, fontSize: 15, fontWeight: 500 },
  flag: { width: 8, height: 8, borderRadius: 999, backgroundColor: "#EDF25C", flexShrink: 0 },
  flagOn: { backgroundColor: "#F06A4F" },
  muted: { color: "#A6A6A6", fontSize: 13 },
  pill: { display: "inline-block", paddingBlock: 3, paddingInline: 8, borderRadius: 999, fontSize: 11, fontWeight: 700 },
  positive: { backgroundColor: "rgba(237,242,92,.14)", color: "#EDF25C" },
  warning: { backgroundColor: "rgba(243,181,98,.16)", color: "#F3B562" },
  critical: { backgroundColor: "rgba(240,106,79,.16)", color: "#FF9A84" },
  neutral: { backgroundColor: "#1B1B1B", color: "#A6A6A6" },
})
