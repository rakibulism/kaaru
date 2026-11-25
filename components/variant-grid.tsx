"use client"

import { useMemo, useState, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"

type Item = { id: string; theme: string; density: string; node: ReactNode }

/** Filters server-rendered tiles by theme and density. */
export function VariantGrid({ items, minTile = 320 }: { items: Item[]; minTile?: number }) {
  const [theme, setTheme] = useState("all")
  const [density, setDensity] = useState("all")
  const themes = useMemo(() => [...new Set(items.map((i) => i.theme))].sort(), [items])
  const densities = useMemo(() => [...new Set(items.map((i) => i.density))].sort(), [items])
  const shown = items.filter((i) => (theme === "all" || i.theme === theme) && (density === "all" || i.density === density))

  const control = (label: string, options: string[], value: string, set: (v: string) => void) =>
    options.length > 1 ? (
      <div role="group" aria-label={label} {...stylex.props(styles.control)}>
        <span {...stylex.props(styles.controlLabel)}>{label}</span>
        {["all", ...options].map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => set(o)}
            {...stylex.props(styles.option, value === o && styles.optionOn)}
          >
            {o === "all" ? "All" : o[0].toUpperCase() + o.slice(1)}
          </button>
        ))}
      </div>
    ) : null

  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        {control("Theme", themes, theme, setTheme)}
        {control("Density", densities, density, setDensity)}
        <span {...stylex.props(styles.count)} aria-live="polite">
          {shown.length} of {items.length}
        </span>
      </div>
      <ul {...stylex.props(styles.grid)} style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${minTile}px), 1fr))` }}>
        {shown.map((i) => (
          <li key={i.id} {...stylex.props(styles.cell)}>
            {i.node}
          </li>
        ))}
      </ul>
    </div>
  )
}

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column", gap: 16 },
  bar: { display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 24, rowGap: 8 },
  control: { display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" },
  controlLabel: { fontSize: 12, color: "var(--k-faint)", marginRight: 6 },
  option: {
    height: 26,
    paddingInline: 8,
    borderWidth: 0,
    borderRadius: 6,
    backgroundColor: { default: "transparent", ":hover": "var(--k-sunken)" },
    color: "var(--k-muted)",
    font: "inherit",
    fontSize: 12,
    cursor: "pointer",
  },
  optionOn: { backgroundColor: { default: "var(--k-sunken)", ":hover": "var(--k-sunken)" }, color: "var(--k-text)", fontWeight: 500 },
  count: { marginLeft: "auto", fontSize: 12, color: "var(--k-faint)", fontVariantNumeric: "tabular-nums" },
  grid: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 12 },
  cell: { display: "flex", minWidth: 0 },
})
