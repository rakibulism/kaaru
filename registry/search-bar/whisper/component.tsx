"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** Frosted white pill on cool lavender gray with the search glyph in a white disc and a blue focus ring. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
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
        <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} />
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

const SMALL = "@media (max-width: 560px)"

const styles = stylex.create({
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
    maxWidth: 420,
    minWidth: 44,
    height: 44,
    paddingLeft: 5,
    paddingRight: { default: 18, [SMALL]: 5 },
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.72)",
    color: "#5D5C70",
    cursor: "text",
    outlineColor: "#1E63E0",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-within": "solid" },
    outlineWidth: 2,
  },
  searchIcon: { display: "grid", placeItems: "center", width: 34, height: 34, flexShrink: 0, borderRadius: 999, backgroundColor: "#FFFFFF", color: "#15142A" },
  input: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#15142A",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#5D5C70" },
  },
})
