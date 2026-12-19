"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** Compact 34px white pill with a faint hairline that darkens on focus; 44px tall on touch screens. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
export function SearchBar({ placeholder, value, defaultValue, onChange, onSubmit, label }: SearchBarProps) {
  const [own, setOwn] = useState(defaultValue ?? "")
  const q = value ?? own
  const change = (next: string) => {
    setOwn(next)
    onChange?.(next)
  }
  return (
    <label {...stylex.props(styles.searchWrap)}>
      <span aria-hidden {...stylex.props(styles.searchIcon)}>
        <HugeiconsIcon icon={Search01Icon} size={15} strokeWidth={1.6} />
      </span>
      <input
        type="search"
        value={q}
        placeholder={placeholder}
        aria-label={label ?? placeholder}
        onChange={(e) => change(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") onSubmit?.(q)
        }}
        {...stylex.props(styles.field, styles.search)}
      />
    </label>
  )
}

const COARSE = "@media (pointer: coarse)"

const styles = stylex.create({
  searchWrap: { position: "relative", display: "flex", width: "100%", minWidth: 0, maxWidth: { default: 320, "@media (max-width: 640px)": "none" } },
  searchIcon: { position: "absolute", insetInlineStart: 12, top: "50%", transform: "translateY(-50%)", display: "flex", color: "#6E7480", pointerEvents: "none" },
  field: {
    boxSizing: "border-box",
    width: "100%",
    minWidth: 0,
    height: { default: 34, [COARSE]: 44 },
    paddingInline: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: "rgba(42, 51, 66, 0.075)", ":focus": "#2A3342" },
    backgroundColor: "#FFFFFF",
    color: "#2A3342",
    font: "inherit",
    fontSize: { default: 13.5, [COARSE]: 16 },
    outline: "none",
  },
  search: { paddingInlineStart: 34, "::placeholder": { color: "#6E7480" } },
})
