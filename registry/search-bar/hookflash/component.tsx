"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** Warm glass pill over an ember wash, with the search glyph in a white disc at its left end. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
export function SearchBar({ placeholder, value, defaultValue, onChange, onSubmit, label }: SearchBarProps) {
  const [own, setOwn] = useState(defaultValue ?? "")
  const q = value ?? own
  const change = (next: string) => {
    setOwn(next)
    onChange?.(next)
  }
  return (
    <label {...stylex.props(styles.search)}>
      <span aria-hidden {...stylex.props(styles.searchIcon)}>
        <HugeiconsIcon icon={Search01Icon} size={15} strokeWidth={1.6} />
      </span>
      <input
        type="search"
        value={q}
        placeholder={placeholder}
        aria-label={label ?? placeholder}
        onChange={(e) => change(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") onSubmit?.(q)
        }}
        {...stylex.props(styles.input)}
      />
    </label>
  )
}

const styles = stylex.create({
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
    minWidth: 0,
    maxWidth: 380,
    height: 46,
    paddingLeft: 6,
    paddingRight: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.6)",
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.5)",
    backdropFilter: "blur(18px) saturate(140%)",
    WebkitBackdropFilter: "blur(18px) saturate(140%)",
    color: "#5E4A4C",
    cursor: "text",
    outlineColor: "#1E1214",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-within": "solid" },
  },
  searchIcon: { display: "inline-grid", placeItems: "center", width: 34, height: 34, borderRadius: 999, backgroundColor: "#FFFFFF", color: "#1E1214", flexShrink: 0 },
  input: {
    flexGrow: 1,
    minWidth: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#1E1214",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#5E4A4C" },
  },
})
