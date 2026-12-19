"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** Solid white 44px pill with a light hairline, from the Huntgroup page header, 300px wide and full width on phones. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
export function SearchBar({ placeholder, value, defaultValue, onChange, onSubmit, label }: SearchBarProps) {
  const [own, setOwn] = useState(defaultValue ?? "")
  const q = value ?? own
  const change = (next: string) => {
    setOwn(next)
    onChange?.(next)
  }
  return (
    <label {...stylex.props(styles.search)}>
      <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.6} aria-hidden {...stylex.props(styles.searchIcon)} />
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

const PHONE = "@media (max-width: 860px)"

const styles = stylex.create({
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: { default: 300, [PHONE]: "100%" },
    minWidth: 0,
    height: 44,
    paddingInline: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E1E2E4",
    backgroundColor: "#FFFFFF",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-within": "solid" },
    outlineWidth: 2,
  },
  searchIcon: { flexShrink: 0, color: "#5F6267" },
  input: {
    flex: 1,
    minWidth: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#151515",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    outline: "none",
    "::placeholder": { color: "#5F6267" },
  },
})
