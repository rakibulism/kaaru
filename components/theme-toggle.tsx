"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons"

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement
    const current =
      root.dataset.theme ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    const next = current === "dark" ? "light" : "dark"
    root.dataset.theme = next
    try {
      localStorage.setItem("kaaru-theme", next)
    } catch {}
  }
  return (
    <button type="button" onClick={toggle} aria-label="Switch light or dark" {...stylex.props(styles.button)}>
      <span {...stylex.props(styles.sun)}>
        <HugeiconsIcon icon={Moon02Icon} size={16} strokeWidth={1.7} />
      </span>
      <span {...stylex.props(styles.moon)}>
        <HugeiconsIcon icon={Sun03Icon} size={16} strokeWidth={1.7} />
      </span>
    </button>
  )
}

const styles = stylex.create({
  button: {
    display: "inline-grid",
    placeItems: "center",
    width: 30,
    height: 30,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: "var(--k-line)", ":hover": "var(--k-line-strong)" },
    borderRadius: 8,
    backgroundColor: "transparent",
    color: "var(--k-muted)",
    cursor: "pointer",
  },
  // Shows the moon in light mode and the sun in dark mode, by color-scheme.
  sun: { display: "var(--k-show-light, inline-flex)" },
  moon: { display: "var(--k-show-dark, none)" },
})
