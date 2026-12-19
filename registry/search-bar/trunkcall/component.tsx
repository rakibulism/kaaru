"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** Sage tinted pill inside a sage capsule, 38px tall, folding to a round tile on phones. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
export function SearchBar({ placeholder, value, defaultValue, onChange, onSubmit, label }: SearchBarProps) {
  const [own, setOwn] = useState(defaultValue ?? "")
  const q = value ?? own
  const change = (next: string) => {
    setOwn(next)
    onChange?.(next)
  }
  return (
    <label {...stylex.props(styles.search)}>
      <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} aria-hidden {...stylex.props(styles.searchIcon)} />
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

const NARROW = "@media (max-width: 640px)"

const styles = stylex.create({
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: { default: 220, [NARROW]: 38 },
    height: 38,
    paddingInline: { default: 14, [NARROW]: 11 },
    flexShrink: 1,
    minWidth: 38,
    borderRadius: 999,
    backgroundColor: "rgba(120,128,100,0.10)",
    color: "#545E47",
    cursor: "text",
  },
  searchIcon: { flexShrink: 0 },
  input: {
    flexGrow: 1,
    minWidth: 0,
    width: { default: "auto", [NARROW]: 0 },
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#1E2812",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#545E47" },
  },
})
