"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

type Props = { text: string; label: string; done?: string; variant?: "quiet" | "solid" }

export function CopyButton({ text, label, done = "Copied", variant = "quiet" }: Props) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }
  return (
    <button type="button" onClick={copy} {...stylex.props(styles.button, variant === "solid" && styles.solid)}>
      <HugeiconsIcon icon={copied ? Tick02Icon : Copy01Icon} size={15} strokeWidth={1.7} />
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  )
}

const styles = stylex.create({
  button: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 30,
    paddingInline: 10,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: "var(--k-line)", ":hover": "var(--k-line-strong)" },
    borderRadius: 8,
    backgroundColor: "var(--k-surface)",
    color: "var(--k-text)",
    font: "inherit",
    fontSize: 12,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "border-color",
    transitionDuration: "120ms",
  },
  solid: {
    borderColor: { default: "var(--k-text)", ":hover": "var(--k-text)" },
    backgroundColor: "var(--k-text)",
    color: "var(--k-canvas)",
  },
})
