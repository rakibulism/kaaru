"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** Translucent rounded rectangle on a warm paper canvas with an orange focus ring; folds to a 40px tile on phones. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
export function SearchBar({ placeholder, value, defaultValue, onChange, onSubmit, label }: SearchBarProps) {
  const [own, setOwn] = useState(defaultValue ?? "")
  const q = value ?? own
  const change = (next: string) => {
    setOwn(next)
    onChange?.(next)
  }
  return (
    <label {...stylex.props(styles.search)}>
      <HugeiconsIcon icon={Search01Icon} size={17} strokeWidth={1.6} aria-hidden />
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

const PHONE = "@media (max-width: 767px)"

const styles = stylex.create({
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 40,
    width: { default: 280, [PHONE]: 40 },
    minWidth: 40,
    flexShrink: 1,
    paddingInline: { default: 14, [PHONE]: 11 },
    borderRadius: 12,
    backgroundColor: { default: "rgba(255,255,255,.38)", ":hover": "rgba(255,255,255,.62)" },
    color: "#585652",
    outline: { default: "none", ":focus-within": "2px solid #CC4808" },
    outlineOffset: 2,
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    width: { default: "auto", [PHONE]: 0 },
    padding: 0,
    borderWidth: 0,
    outline: "none",
    backgroundColor: "transparent",
    color: "#1F201D",
    font: "inherit",
    fontSize: 14,
    "::placeholder": { color: "#585652" },
  },
})
