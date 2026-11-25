"use client"

import { useId } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { FilterBarProps } from "../_contract"

export function FilterBar({ searchPlaceholder, filters, values, onChange, resultCount }: FilterBarProps) {
  const uid = useId()
  return (
    <div role="search" {...stylex.props(styles.root)}>
      <label {...stylex.props(styles.search)}>
        <span {...stylex.props(styles.srOnly)}>{searchPlaceholder}</span>
        <HugeiconsIcon icon={Search01Icon} size={ICON} strokeWidth={1.6} {...stylex.props(styles.searchIcon)} />
        <input
          type="search"
          value={values.query}
          placeholder={searchPlaceholder}
          onChange={(event) => onChange({ ...values, query: event.target.value })}
          {...stylex.props(styles.input)}
        />
      </label>
      <div {...stylex.props(styles.filters)}>
        {filters.map((filter) => {
          const id = `${uid}-${filter.id}`
          return (
            <div key={filter.id} {...stylex.props(styles.field)}>
              <label htmlFor={id} {...stylex.props(styles.srOnly)}>
                {filter.label}
              </label>
              <select
                id={id}
                value={values[filter.id] ?? filter.options[0]?.value}
                onChange={(event) => onChange({ ...values, [filter.id]: event.target.value })}
                {...stylex.props(styles.select)}
              >
                {filter.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={1.8} {...stylex.props(styles.chevron)} />
            </div>
          )
        })}
      </div>
      {resultCount !== undefined ? (
        <p aria-live="polite" {...stylex.props(styles.count)}>
          {resultCount.toLocaleString("en-US")} results
        </p>
      ) : null}
    </div>
  )
}

const ICON = 18
const MOBILE = "@media (max-width: 767px)"

const styles = stylex.create({
  root: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 12,
    minWidth: 0,
    color: "#ececee",
    fontFamily: "inherit",
  },
  search: { position: "relative", display: "flex", alignItems: "center", flex: { default: "1 1 280px", [MOBILE]: "1 1 100%" }, minWidth: 0 },
  searchIcon: { position: "absolute", left: 16, color: "#8d9098", pointerEvents: "none" },
  input: {
    width: "100%",
    minWidth: 0,
    height: 48,
    paddingLeft: 46,
    paddingRight: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: "#26282c", ":focus": "#9db4ff" },
    borderRadius: 16,
    backgroundColor: "#17181b",
    color: "#ececee",
    font: "inherit",
    fontSize: 15,
    outline: "none",
    "::placeholder": { color: "#6c6f77" },
  },
  filters: { display: "flex", flexWrap: "wrap", gap: 10, minWidth: 0 },
  field: { position: "relative", display: "flex", alignItems: "center", minWidth: 0 },
  select: {
    appearance: "none",
    height: 48,
    maxWidth: "100%",
    paddingLeft: 18,
    paddingRight: 40,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: "#26282c", ":focus": "#9db4ff" },
    borderRadius: 16,
    backgroundColor: { default: "#17181b", ":hover": "#1c1e24" },
    color: "#ececee",
    font: "inherit",
    fontSize: 14,
    cursor: "pointer",
    outline: "none",
  },
  chevron: { position: "absolute", right: 16, color: "#8d9098", pointerEvents: "none" },
  count: { margin: 0, marginLeft: "auto", fontSize: 14, fontWeight: 300, color: "#8d9098", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  srOnly: { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" },
})
