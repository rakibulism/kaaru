"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { Filter, FilterBarProps } from "../_contract"

/**
 * One wrapping row above a list, closed by a hairline: a white search pill, small segmented controls
 * for filters with three choices or fewer, pill selects with a drawn caret for longer ones, and a
 * muted count at the far end.
 */
export function FilterBar({ searchPlaceholder, filters, values, onChange, resultCount }: FilterBarProps) {
  const set = (id: string, v: string) => onChange({ ...values, [id]: v })

  const segmented = (f: Filter) => (
    <div key={f.id} role="radiogroup" aria-label={f.label} {...stylex.props(styles.seg)}>
      {f.options.map((o) => {
        const on = values[f.id] === o.value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => set(f.id, o.value)}
            {...stylex.props(styles.opt, on && styles.optOn)}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )

  const select = (f: Filter) => (
    <label key={f.id} {...stylex.props(styles.selectWrap)}>
      <span {...stylex.props(styles.srOnly)}>{f.label}</span>
      <select value={values[f.id] ?? f.options[0]?.value} onChange={(e) => set(f.id, e.target.value)} {...stylex.props(styles.field, styles.select)}>
        {f.options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  )

  return (
    <div role="search" {...stylex.props(styles.bar)}>
      <label {...stylex.props(styles.searchWrap)}>
        <span {...stylex.props(styles.srOnly)}>{searchPlaceholder}</span>
        <span aria-hidden {...stylex.props(styles.searchIcon)}>
          <HugeiconsIcon icon={Search01Icon} size={15} strokeWidth={1.6} />
        </span>
        <input
          type="search"
          value={values.query}
          placeholder={searchPlaceholder}
          onChange={(e) => onChange({ ...values, query: e.target.value })}
          {...stylex.props(styles.field, styles.search)}
        />
      </label>
      {filters.map((f) => (f.options.length <= 3 ? segmented(f) : select(f)))}
      {resultCount !== undefined ? (
        <span aria-live="polite" {...stylex.props(styles.count)}>
          {resultCount.toLocaleString("en-US")} {resultCount === 1 ? "result" : "results"}
        </span>
      ) : null}
    </div>
  )
}

const COARSE = "@media (pointer: coarse)"

const styles = stylex.create({
  bar: {
    boxSizing: "border-box",
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 10,
    width: "100%",
    paddingBlock: 12,
    paddingInline: { default: 20, "@media (max-width: 640px)": 14 },
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(42, 51, 66, 0.075)",
    color: "#2A3342",
    fontFamily: "inherit",
  },
  srOnly: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
  searchWrap: { position: "relative", display: "flex", flexGrow: 1, flexShrink: 1, flexBasis: 220, minWidth: 0, maxWidth: { default: 320, "@media (max-width: 640px)": "none" } },
  searchIcon: { position: "absolute", insetInlineStart: 12, top: "50%", transform: "translateY(-50%)", display: "flex", color: "#6E7480", pointerEvents: "none" },
  field: {
    boxSizing: "border-box",
    width: "100%",
    minWidth: 0,
    height: { default: 34, [COARSE]: 44 },
    paddingInline: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: "rgba(42, 51, 66, 0.075)", ":focus": "#2A3342" },
    backgroundColor: "#FFFFFF",
    color: "#2A3342",
    font: "inherit",
    fontSize: { default: 13.5, [COARSE]: 16 },
    outline: "none",
  },
  search: { paddingInlineStart: 34, "::placeholder": { color: "#6E7480" } },
  selectWrap: { display: "flex", flexGrow: { default: 0, "@media (max-width: 640px)": 1 }, flexBasis: { default: 200, "@media (max-width: 640px)": "100%" }, minWidth: 0 },
  select: {
    appearance: "none",
    paddingInlineEnd: 34,
    cursor: "pointer",
    backgroundImage:
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12' fill='none'%3E%3Cpath d='M3 4.5 6 7.5 9 4.5' stroke='%238A909A' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 12px center",
    backgroundSize: "12px 12px",
  },
  seg: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    maxWidth: "100%",
    padding: 3,
    borderRadius: 10,
    backgroundColor: "color-mix(in srgb, #1D518D 4%, #FFFFFF)",
    overflowX: "auto",
    scrollbarWidth: "none",
  },
  opt: {
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    height: { default: 26, [COARSE]: 32 },
    paddingBlock: 0,
    paddingInline: 9,
    borderRadius: 7,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    backgroundColor: "transparent",
    color: { default: "#5E6673", ":hover": "#2A3342" },
    font: "inherit",
    fontSize: 12.5,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color, border-color",
    transitionDuration: "140ms",
    outlineColor: "#3284F6",
    outlineOffset: -1,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  optOn: {
    backgroundColor: "#FFFFFF",
    borderColor: "color-mix(in srgb, #1D518D 12%, transparent)",
    color: { default: "#2A3342", ":hover": "#2A3342" },
  },
  count: { marginInlineStart: { default: "auto", "@media (max-width: 640px)": 0 }, fontSize: 12, color: "#5E6673", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
})
