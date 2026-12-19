"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** Small gray filled pill from the Dialplan table head, 210px wide, set in a frosted card. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
export function SearchBar({ placeholder, value, defaultValue, onChange, onSubmit, label }: SearchBarProps) {
  const [own, setOwn] = useState(defaultValue ?? "")
  const q = value ?? own
  const change = (next: string) => {
    setOwn(next)
    onChange?.(next)
  }
  return (
    <label {...stylex.props(styles.search)}>
      <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.5} aria-hidden />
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
    flexShrink: 0,
    height: { default: 38, [PHONE]: 44 },
    width: { default: 210, [PHONE]: 150 },
    paddingInline: 12,
    borderRadius: 999,
    backgroundColor: "#ECECEB",
    color: "#6B6B68",
  },
  input: {
    appearance: "none",
    borderWidth: 0,
    backgroundColor: "transparent",
    outline: "none",
    minWidth: 0,
    flex: "1 1 auto",
    fontFamily: "inherit",
    fontSize: { default: 13, [PHONE]: 16 },
    color: "#232322",
  },
})
