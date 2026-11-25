"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/** A frosted charcoal capsule; the active tab's icon sits in an acid-lime pill. */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <nav aria-label="Sections" {...stylex.props(styles.bar)}>
      <ul {...stylex.props(styles.list, styles.cols(items.length))}>
        {items.map((t) => {
          const on = t.id === activeId
          return (
            <li key={t.id} {...stylex.props(styles.li)}>
              <button
                type="button"
                aria-current={on ? "page" : undefined}
                aria-label={t.badge ? `${t.label}, ${t.badge} new` : undefined}
                onClick={() => onSelect?.(t.id)}
                {...stylex.props(styles.tab, on && styles.on)}
              >
                <span {...stylex.props(styles.glyph, on && styles.glyphOn)}>
                  <HugeiconsIcon icon={t.icon} size={21} strokeWidth={1.6} aria-hidden />
                  {t.badge ? <span aria-hidden {...stylex.props(styles.badge)}>{t.badge}</span> : null}
                </span>
                {t.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

const styles = stylex.create({
  bar: {
    width: "100%",
    padding: 6,
    borderRadius: 999,
    backgroundColor: "rgba(28,28,28,0.78)",
    backdropFilter: "saturate(180%) blur(22px)",
    WebkitBackdropFilter: "saturate(180%) blur(22px)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.10)",
    color: "#ffffff",
    fontFamily: "inherit",
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid" },
  cols: (n: number) => ({ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }),
  li: { display: "flex", justifyContent: "center", minWidth: 0 },
  tab: {
    display: "grid",
    justifyItems: "center",
    gap: 2,
    width: "100%",
    paddingBlock: 4,
    paddingInline: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "#9e9e9e",
    font: "inherit",
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: "0.01em",
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#d7ff00",
    outlineOffset: 0,
  },
  on: { color: "#ffffff" },
  glyph: { position: "relative", display: "inline-grid", placeItems: "center", width: 44, height: 30, borderRadius: 999, transitionProperty: "background-color", transitionDuration: "140ms" },
  glyphOn: { backgroundColor: "#d7ff00", color: "#121212" },
  badge: {
    position: "absolute",
    top: -2,
    right: 2,
    display: "inline-grid",
    placeItems: "center",
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    borderRadius: 999,
    backgroundColor: "#ff7a6b",
    color: "#121212",
    fontSize: 10,
    fontWeight: 700,
    lineHeight: 1,
  },
})
