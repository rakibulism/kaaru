"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** White glass pill with a bright rim over a deep teal gradient, white glyph and pale aqua placeholder. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
export function SearchBar({ placeholder, value, defaultValue, onChange, onSubmit, label }: SearchBarProps) {
  const [own, setOwn] = useState(defaultValue ?? "")
  const q = value ?? own
  const change = (next: string) => {
    setOwn(next)
    onChange?.(next)
  }
  return (
    <label {...stylex.props(styles.search)}>
      <HugeiconsIcon icon={Search01Icon} size={17} strokeWidth={1.5} aria-hidden {...stylex.props(styles.searchIcon)} />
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
    gap: 8,
    width: "100%",
    minWidth: 40,
    maxWidth: 360,
    height: 40,
    paddingInline: 12,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.42)",
    borderRadius: 999,
    backgroundColor: { default: "rgba(255,255,255,.16)", ":hover": "rgba(255,255,255,.26)" },
    backdropFilter: "blur(14px)",
    cursor: "text",
    outline: { default: "none", ":focus-within": "2px solid #FFFFFF" },
    outlineOffset: 2,
  },
  searchIcon: { flexShrink: 0, color: "#FFFFFF" },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#FFFFFF",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#D6EEF4" },
  },
})
