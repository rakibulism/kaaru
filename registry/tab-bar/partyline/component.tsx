"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/** A floating dark-glass capsule: the current tab is a white pill, the rest icon over label with green badges. */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <nav aria-label="Main" {...stylex.props(styles.wrap)}>
      <ul {...stylex.props(styles.bar)}>
        {items.map((t) => {
          const on = t.id === activeId
          return (
            <li key={t.id} {...stylex.props(styles.cell)}>
              <button
                type="button"
                aria-current={on ? "page" : undefined}
                aria-label={t.badge ? `${t.label}, ${t.badge} new` : undefined}
                onClick={() => onSelect?.(t.id)}
                {...stylex.props(styles.tab, on ? styles.live : styles.idle)}
              >
                <span {...stylex.props(styles.iconWrap)}>
                  <HugeiconsIcon icon={t.icon} size={on ? 20 : 22} strokeWidth={1.6} aria-hidden />
                  {t.badge && !on ? (
                    <span aria-hidden {...stylex.props(styles.badge)}>
                      {t.badge}
                    </span>
                  ) : null}
                </span>
                <span {...stylex.props(styles.label)}>{t.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

const styles = stylex.create({
  wrap: { boxSizing: "border-box", width: "100%", padding: 12, backgroundColor: "#0B0A0D", fontFamily: "inherit" },
  bar: {
    listStyle: "none",
    margin: 0,
    marginInline: "auto",
    display: "flex",
    alignItems: "center",
    gap: 2,
    maxWidth: 520,
    padding: 6,
    borderRadius: 999,
    backgroundColor: "rgba(30,29,33,.72)",
    backdropFilter: "blur(24px) saturate(1.4)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.08)",
  },
  cell: { flexGrow: 1, flexBasis: 0, minWidth: 0, display: "flex" },
  tab: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    width: "100%",
    height: 54,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    font: "inherit",
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: -2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  live: { backgroundColor: "#FFFFFF", color: "#111013" },
  idle: { color: { default: "#A6A3AB", ":active": "#F5F4F2" } },
  iconWrap: { position: "relative", display: "inline-flex" },
  badge: {
    position: "absolute",
    top: -4,
    right: -10,
    minWidth: 18,
    height: 18,
    paddingInline: 5,
    boxSizing: "border-box",
    borderRadius: 999,
    backgroundColor: "#6ECC64",
    color: "#0B0A0D",
    fontSize: 11,
    fontWeight: 600,
    lineHeight: "18px",
    textAlign: "center",
  },
  label: { fontSize: 11, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" },
})
