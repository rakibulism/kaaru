"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** White 44px pill on a cool blue-gray canvas, about a third of the screen wide. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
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

const styles = stylex.create({
  search: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "min(380px, 34vw)",
    height: 44,
    paddingInline: 16,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#5F646C",
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    borderWidth: 0,
    outline: "none",
    backgroundColor: "transparent",
    color: "#0B0D0E",
    font: "inherit",
    fontSize: 14,
    "::placeholder": { color: "#5F646C" },
  },
})
