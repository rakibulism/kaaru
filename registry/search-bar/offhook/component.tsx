"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** White 44px pill on a warm stone canvas, sized to the screen, with a dark focus ring. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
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

const styles = stylex.create({
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    flexShrink: 1,
    minWidth: 0,
    width: "min(380px, 40vw)",
    height: 44,
    paddingInline: 18,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#5F5D57",
    outlineColor: "#141312",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-within": "solid" },
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#141312",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#5F5D57" },
  },
})
