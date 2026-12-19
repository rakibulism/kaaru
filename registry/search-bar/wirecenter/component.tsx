"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** Mint-gray filled pill from the Wirecenter projects table, set in a white card on the dotted mint canvas. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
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
    height: { default: 40, [PHONE]: 44 },
    paddingInline: 14,
    borderRadius: 999,
    backgroundColor: "#F1F4F1",
    color: "#535C57",
    maxWidth: { default: 320, [PHONE]: "none" },
  },
  input: {
    appearance: "none",
    borderWidth: 0,
    backgroundColor: "transparent",
    outline: "none",
    flexGrow: 1,
    minWidth: 0,
    padding: 0,
    fontFamily: "inherit",
    lineHeight: "inherit",
    fontSize: { default: 14, [PHONE]: 16 },
    color: "#10161A",
    height: "100%",
  },
})
