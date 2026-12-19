"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** Ghost pill with no fill that turns white on hover and focus; narrows on laptops and folds to a 44px disc on phones. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
export function SearchBar({ placeholder, value, defaultValue, onChange, onSubmit, label }: SearchBarProps) {
  const [own, setOwn] = useState(defaultValue ?? "")
  const q = value ?? own
  const change = (next: string) => {
    setOwn(next)
    onChange?.(next)
  }
  return (
    <label {...stylex.props(styles.search)}>
      <HugeiconsIcon icon={Search01Icon} size={17} strokeWidth={1.6} aria-hidden {...stylex.props(styles.searchIcon)} />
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

const NARROW = "@media (max-width: 1180px)"
const PHONE = "@media (max-width: 640px)"

const styles = stylex.create({
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: { default: 300, [NARROW]: 220, [PHONE]: 44 },
    height: 44,
    paddingInline: { default: 16, [PHONE]: 13 },
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#FFFFFF", ":focus-within": "#FFFFFF" },
    color: "#6B6B70",
    overflow: "hidden",
    cursor: "text",
  },
  searchIcon: { flexShrink: 0 },
  input: {
    flexGrow: 1,
    minWidth: 0,
    borderWidth: 0,
    padding: 0,
    backgroundColor: "transparent",
    color: "#1B1A1D",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#6B6B70" },
  },
})
