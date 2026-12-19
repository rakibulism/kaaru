"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** Plain white pill on light gray with a soft round key hint chip tucked into its right end. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
export function SearchBar({ placeholder, value, defaultValue, onChange, onSubmit, label, shortcut }: SearchBarProps) {
  const [own, setOwn] = useState(defaultValue ?? "")
  const q = value ?? own
  const change = (next: string) => {
    setOwn(next)
    onChange?.(next)
  }
  return (
    <label {...stylex.props(styles.search, shortcut ? styles.withKbd : null)}>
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
      {shortcut ? <kbd {...stylex.props(styles.kbd)}>{shortcut}</kbd> : null}
    </label>
  )
}

const styles = stylex.create({
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: 260,
    maxWidth: "100%",
    minWidth: 0,
    flexShrink: 1,
    height: 44,
    paddingLeft: 16,
    paddingRight: 16,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#696969",
    cursor: "text",
    outlineOffset: 2,
    outlineColor: "#111111",
    outlineStyle: { default: "none", ":focus-within": "solid" },
    outlineWidth: 2,
  },
  withKbd: { paddingRight: 8 },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#111111",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#696969" },
  },
  kbd: {
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    height: 24,
    paddingInline: 8,
    borderRadius: 999,
    backgroundColor: "#F7F8F3",
    color: "#696969",
    fontFamily: "inherit",
    fontSize: 11,
  },
})
