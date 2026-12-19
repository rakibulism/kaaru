"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** Charcoal pill with a hairline, 260px wide, that folds to a round search disc under 1100px. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
export function SearchBar({ placeholder, value, defaultValue, onChange, onSubmit, label }: SearchBarProps) {
  const [own, setOwn] = useState(defaultValue ?? "")
  const q = value ?? own
  const change = (next: string) => {
    setOwn(next)
    onChange?.(next)
  }
  return (
    <label {...stylex.props(styles.search)}>
      <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.6} aria-hidden />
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

const MID = "@media (max-width: 1100px)"

const styles = stylex.create({
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: { default: 260, [MID]: 40 },
    minWidth: 40,
    height: 40,
    flexShrink: 1,
    paddingInline: { default: 14, [MID]: 10 },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#2E2E2E",
    borderRadius: 999,
    backgroundColor: "rgba(22,22,22,.72)",
    color: "#9A9A9A",
    outline: { default: "none", ":focus-within": "2px solid #E6E6E6" },
    outlineOffset: 2,
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    width: { default: "auto", [MID]: 0 },
    padding: 0,
    borderWidth: 0,
    outline: "none",
    backgroundColor: "transparent",
    color: "#E6E6E6",
    font: "inherit",
    fontSize: 14,
    "::placeholder": { color: "#9A9A9A" },
  },
})
