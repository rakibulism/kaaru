"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** Graphite pill on black with an acid yellow focus ring; a 40px rounded rectangle on phones. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
export function SearchBar({ placeholder, value, defaultValue, onChange, onSubmit, label }: SearchBarProps) {
  const [own, setOwn] = useState(defaultValue ?? "")
  const q = value ?? own
  const change = (next: string) => {
    setOwn(next)
    onChange?.(next)
  }
  return (
    <label {...stylex.props(styles.search)}>
      <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} aria-hidden />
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
    gap: 8,
    width: "100%",
    maxWidth: 440,
    minWidth: 0,
    height: { default: 44, [PHONE]: 40 },
    paddingInline: { default: 18, [PHONE]: 12 },
    borderRadius: { default: 999, [PHONE]: 14 },
    backgroundColor: "#222222",
    color: "#9e9e9e",
    fontSize: 14,
    outlineColor: "#d7ff00",
    outlineWidth: { default: 0, ":focus-within": 2 },
    outlineStyle: "solid",
    outlineOffset: 2,
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#ffffff",
    font: "inherit",
    outline: "none",
    "::placeholder": { color: "#9e9e9e" },
  },
})
