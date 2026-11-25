"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/** A near-black floating capsule; the live tab sits on a lime blob. */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <div {...stylex.props(styles.root)}>
      <nav aria-label="Tabs" {...stylex.props(styles.bar)}>
        <ul {...stylex.props(styles.list)}>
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
                  <span {...stylex.props(styles.iconWrap)}>
                    <HugeiconsIcon icon={t.icon} size={22} strokeWidth={1.6} aria-hidden="true" />
                    {t.badge ? (
                      <span aria-hidden="true" {...stylex.props(styles.badge, on && styles.badgeOn)}>
                        {t.badge > 99 ? "99+" : t.badge}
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
    </div>
  )
}

const styles = stylex.create({
  root: {
    paddingInline: 12,
    paddingTop: 10,
    paddingBottom: "calc(10px + env(safe-area-inset-bottom, 0px))",
    backgroundColor: "#EDEEEF",
    fontFamily: "inherit",
  },
  bar: {
    maxWidth: 480,
    marginInline: "auto",
    padding: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#2B2B2B",
    backgroundColor: "rgba(16,16,16,.92)",
    backdropFilter: "saturate(160%) blur(20px)",
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "flex", gap: 2 },
  li: { flex: "1 1 0", minWidth: 0 },
  tab: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    minHeight: 54,
    paddingInline: 2,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "#9C9C9C",
    font: "inherit",
    cursor: "pointer",
    outlineColor: "#EDF25C",
    outlineOffset: -2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.94)" },
    transitionProperty: "background-color, color, transform",
    transitionDuration: "140ms",
  },
  on: { color: "#151515", backgroundColor: "#EDF25C" },
  iconWrap: { position: "relative", display: "grid" },
  badge: {
    position: "absolute",
    top: -4,
    right: -10,
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    borderRadius: 999,
    backgroundColor: "#EDF25C",
    color: "#151515",
    fontSize: 10,
    fontWeight: 700,
  },
  badgeOn: { backgroundColor: "#151515", color: "#EDF25C" },
  label: { fontSize: 11, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" },
})
