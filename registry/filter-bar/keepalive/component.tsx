"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { FilterBarProps } from "../_contract"

/** White pills on the canvas: a search pill, then one dropdown pill per filter, the count in a black chip. */
export function FilterBar({ searchPlaceholder, filters, values, onChange, resultCount }: FilterBarProps) {
  return (
    <div role="search" {...stylex.props(styles.bar)}>
      <label {...stylex.props(styles.search)}>
        <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} aria-hidden />
        <input
          type="search"
          value={values.query}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          onChange={(e) => onChange({ ...values, query: e.target.value })}
          {...stylex.props(styles.input)}
        />
      </label>
      {filters.map((f) => (
        <label key={f.id} {...stylex.props(styles.choice)}>
          <span {...stylex.props(styles.sr)}>{f.label}</span>
          <select value={values[f.id] ?? f.options[0]?.value} onChange={(e) => onChange({ ...values, [f.id]: e.target.value })} {...stylex.props(styles.select)}>
            {f.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <span aria-hidden {...stylex.props(styles.chevron)}>
            <HugeiconsIcon icon={ArrowDown01Icon} size={15} strokeWidth={1.6} />
          </span>
        </label>
      ))}
      {resultCount !== undefined ? (
        <span aria-live="polite" {...stylex.props(styles.count)}>
          <span aria-hidden {...stylex.props(styles.dot)} />
          {resultCount.toLocaleString("en-US")}
        </span>
      ) : null}
    </div>
  )
}

const styles = stylex.create({
  bar: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
    width: "100%",
    padding: 12,
    borderRadius: 28,
    backgroundColor: "#EEEEEE",
    color: "#111111",
    fontFamily: "inherit",
  },
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 8,
    flex: "1 1 220px",
    minWidth: 0,
    maxWidth: 360,
    height: 44,
    paddingInline: 16,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#696969",
    cursor: "text",
    outlineOffset: 2,
    outlineColor: "#111111",
    outlineStyle: { default: "none", ":focus-within": "solid" },
    outlineWidth: 2,
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#111111",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#696969" },
  },
  choice: { position: "relative", display: "inline-flex", flexShrink: 0, maxWidth: "100%" },
  select: {
    appearance: "none",
    height: 44,
    maxWidth: "100%",
    paddingLeft: 16,
    paddingRight: 38,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#111111",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    outlineOffset: 2,
    transitionProperty: "transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  chevron: { position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", display: "inline-flex", pointerEvents: "none", color: "#111111" },
  count: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 28,
    marginLeft: "auto",
    paddingInline: 11,
    borderRadius: 999,
    backgroundColor: "#1A1A1C",
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: 600,
    fontVariantNumeric: "tabular-nums",
  },
  dot: { width: 6, height: 6, borderRadius: 999, backgroundColor: "#DCFF44" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
