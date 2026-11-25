"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/** The ink capsule: white glyphs on near-black, the live tab a white pill holding its icon and label. */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <nav aria-label="Tabs" {...stylex.props(styles.bar)}>
      <ul {...stylex.props(styles.list)}>
        {items.map((it) => {
          const on = it.id === activeId
          return (
            <li key={it.id} {...stylex.props(styles.li, on && styles.liOn)}>
              <button
                type="button"
                aria-current={on ? "page" : undefined}
                aria-label={it.badge ? `${it.label}, ${it.badge} new` : it.label}
                title={it.label}
                onClick={() => onSelect?.(it.id)}
                {...stylex.props(styles.tab, on && styles.on)}
              >
                <span {...stylex.props(styles.iconWrap)}>
                  <HugeiconsIcon icon={it.icon} size={on ? 20 : 22} strokeWidth={on ? 1.8 : 1.6} aria-hidden />
                  {it.badge && !on ? <span aria-hidden {...stylex.props(styles.badge)} /> : null}
                </span>
                {on ? (
                  <span aria-hidden {...stylex.props(styles.labelOn)}>
                    {it.label}
                  </span>
                ) : null}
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
    boxSizing: "border-box",
    width: "min(100%, 420px)",
    marginInline: "auto",
    padding: 6,
    borderRadius: 999,
    backgroundColor: "rgba(12,12,14,.92)",
    backdropFilter: "saturate(160%) blur(16px)",
    WebkitBackdropFilter: "saturate(160%) blur(16px)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.08)",
    fontFamily: "inherit",
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "flex", alignItems: "center", gap: 4 },
  li: { flexGrow: 1, flexShrink: 1, flexBasis: 0, minWidth: 0 },
  liOn: { flexGrow: 2.2 },
  tab: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    width: "100%",
    height: 52,
    paddingInline: 6,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "rgba(255,255,255,.62)",
    font: "inherit",
    cursor: "pointer",
    transitionProperty: "background-color, color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.94)" },
    outlineColor: "#1754EA",
    outlineOffset: 2,
  },
  on: { color: "#0C0C0E", backgroundColor: "#FFFFFF" },
  iconWrap: { position: "relative", display: "inline-flex", flexShrink: 0 },
  badge: { position: "absolute", top: -1, right: -2, width: 8, height: 8, borderRadius: 999, backgroundColor: "#D6336C", outlineWidth: 2, outlineStyle: "solid", outlineColor: "#0C0C0E" },
  labelOn: { fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 },
})
