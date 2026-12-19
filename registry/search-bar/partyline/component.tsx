"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** Frosted rounded square on near-black with a green focus ring; narrows on laptops and folds to a 44px tile on phones. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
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

const MID = "@media (max-width: 1199px)"
const PHONE = "@media (max-width: 640px)"

const styles = stylex.create({
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 44,
    width: { default: 300, [MID]: 220, [PHONE]: 44 },
    minWidth: 44,
    flexShrink: 1,
    paddingInline: { default: 14, [PHONE]: 13 },
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,.12)",
    color: "rgba(245,244,242,.82)",
    outline: { default: "none", ":focus-within": "2px solid #6ECC64" },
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
    color: "#F5F4F2",
    font: "inherit",
    fontSize: 14,
    "::placeholder": { color: "rgba(245,244,242,.82)" },
  },
})
