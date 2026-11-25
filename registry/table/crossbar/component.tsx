"use client"

import { useMemo, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { TableColumn, TableProps, TableRow } from "../_contract"

const PHONE = "@media (max-width: 720px)"

type Sort = { key: string; dir: "asc" | "desc" } | null

const compare = (a: string | number, b: string | number) =>
  typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b), "en-US", { numeric: true })

/** A white panel with a gray pill header row; every column sorts, and status reads as a small pill. */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  const [sort, setSort] = useState<Sort>(null)
  const sorted = useMemo(() => {
    if (!sort) return rows
    const out = [...rows].sort((x: TableRow, y: TableRow) => compare(x[sort.key], y[sort.key]))
    return sort.dir === "desc" ? out.reverse() : out
  }, [rows, sort])

  const toggle = (c: TableColumn) =>
    setSort((s) => {
      const first = c.kind === "number" ? "desc" : "asc"
      if (!s || s.key !== c.key) return { key: c.key, dir: first }
      return { key: c.key, dir: s.dir === "asc" ? "desc" : "asc" }
    })

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.scroll)}>
        <table {...stylex.props(styles.table)}>
          <thead>
            <tr>
              {columns.map((c) => {
                const on = sort?.key === c.key
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={on ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
                    {...stylex.props(styles.th, c.kind === "number" && styles.r)}
                  >
                    <button type="button" onClick={() => toggle(c)} {...stylex.props(styles.sort, on && styles.sortOn)}>
                      {c.label}
                      <span aria-hidden>{on ? (sort.dir === "asc" ? " ↑" : " ↓") : ""}</span>
                    </button>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => (
              <tr key={row.id}>
                {columns.map((c, i) => {
                  const v = row[c.key]
                  const cellStyle = [styles.td, c.kind === "number" && styles.r, c.kind === "muted" && styles.muted, i === 0 && styles.first]
                  if (c.kind === "status") {
                    const tone = statusTone[String(v)] ?? "neutral"
                    return (
                      <td key={c.key} {...stylex.props(...cellStyle)}>
                        <span {...stylex.props(styles.pill, styles[tone])}>{v}</span>
                      </td>
                    )
                  }
                  return i === 0 ? (
                    <th key={c.key} scope="row" {...stylex.props(...cellStyle)}>
                      {v}
                    </th>
                  ) : (
                    <td key={c.key} {...stylex.props(...cellStyle)}>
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
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    padding: 24,
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 32, [PHONE]: 24 },
    color: "#161616",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 18, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#545454" },
  scroll: { overflowX: "auto", marginInline: -4, paddingInline: 4 },
  table: { width: "100%", minWidth: 460, borderCollapse: "collapse", fontSize: 14 },
  th: {
    paddingBlock: 10,
    paddingInline: 8,
    fontWeight: 400,
    color: "#545454",
    textAlign: "left",
    backgroundColor: "#F6F6F6",
    whiteSpace: "nowrap",
    borderRadius: { default: 0, ":first-child": "999px 0 0 999px", ":last-child": "0 999px 999px 0" },
  },
  r: { textAlign: "right" },
  sort: {
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "inherit",
    font: "inherit",
    fontWeight: "inherit",
    cursor: "pointer",
    outlineColor: "#161616",
    outlineOffset: 2,
  },
  sortOn: { color: "#161616", fontWeight: 500 },
  td: {
    paddingBlock: 13,
    paddingInline: 8,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#EDEDED",
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  },
  first: { textAlign: "left", fontWeight: 400 },
  muted: { color: "#545454" },
  pill: { display: "inline-flex", alignItems: "center", height: 22, paddingInline: 10, borderRadius: 999, fontSize: 12, fontWeight: 500 },
  positive: { backgroundColor: "#161616", color: "#FFFFFF" },
  warning: { backgroundColor: "#EBEBEB", color: "#161616" },
  critical: { backgroundColor: "#FF5401", color: "#161616" },
  neutral: { backgroundColor: "#F6F6F6", color: "#545454" },
})
