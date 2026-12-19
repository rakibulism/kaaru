"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { SearchBarProps } from "../_contract"

/** Frosted pill with a hairline on a cool gray canvas and a mono key hint chip that hides on phones. Works controlled (`value`) or on its own; Enter calls `onSubmit`. */
export function SearchBar({ placeholder, value, defaultValue, onChange, onSubmit, label, shortcut }: SearchBarProps) {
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
      {shortcut ? <kbd {...stylex.props(styles.kbd)}>{shortcut}</kbd> : null}
    </label>
  )
}

const NARROW = "@media (max-width: 640px)"

const styles = stylex.create({
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
    minWidth: 0,
    maxWidth: 420,
    height: 44,
    paddingInline: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#DCDDE0",
    backgroundColor: "rgba(250,250,250,.7)",
    color: "#5D5F66",
    ":focus-within": { borderColor: "#111214" },
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#111214",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#5D5F66" },
  },
  kbd: {
    display: { default: "inline", [NARROW]: "none" },
    fontFamily: '"Geist Mono", ui-monospace, Menlo, monospace',
    fontSize: 11,
    paddingInline: 7,
    paddingBlock: 3,
    borderRadius: 8,
    backgroundColor: "#F0F0F1",
    color: "#5D5F66",
  },
})
