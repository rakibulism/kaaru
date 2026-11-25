"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

/** A frosted cream glass bar with a lit hairline edge: gray tabs, the current one in ink. */
export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <div {...stylex.props(styles.wrap)}>
      <nav aria-label="Main" {...stylex.props(styles.bar, styles.cols(items.length))}>
        {items.map((t) => {
          const on = t.id === activeId
          return (
            <button
              key={t.id}
              type="button"
              aria-current={on ? "page" : undefined}
              aria-label={t.badge ? `${t.label}, ${t.badge} new` : undefined}
              onClick={() => onSelect?.(t.id)}
              {...stylex.props(styles.tab, on && styles.tabOn)}
            >
              <span {...stylex.props(styles.iconWrap)}>
                <HugeiconsIcon icon={t.icon} size={20} strokeWidth={1.6} aria-hidden />
                {t.badge ? (
                  <span aria-hidden {...stylex.props(styles.badge)}>
                    {t.badge}
                  </span>
                ) : null}
              </span>
              <span {...stylex.props(styles.label)}>{t.label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}

const styles = stylex.create({
  wrap: { boxSizing: "border-box", width: "100%", padding: 12, backgroundColor: "#F4F1EC", fontFamily: "inherit" },
  bar: {
    display: "grid",
    alignItems: "center",
    paddingBlock: 6,
    borderRadius: 20,
    backgroundColor: "#F2EEE7",
    backgroundImage: "linear-gradient(140deg, rgba(255,255,255,.58) 0%, rgba(255,255,255,.38) 100%)",
    backdropFilter: "blur(22px) saturate(1.7)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.9)",
  },
  cols: (n: number) => ({ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }),
  tab: {
    display: "grid",
    justifyItems: "center",
    gap: 2,
    minWidth: 0,
    paddingBlock: 4,
    paddingInline: 0,
    borderWidth: 0,
    borderRadius: 12,
    backgroundColor: "transparent",
    color: "#585652",
    font: "inherit",
    cursor: "pointer",
    outlineColor: "#CC4808",
    outlineOffset: -2,
  },
  tabOn: { color: "#1F201D" },
  iconWrap: { position: "relative", display: "inline-flex" },
  badge: {
    position: "absolute",
    top: -5,
    right: -10,
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    boxSizing: "border-box",
    borderRadius: 999,
    backgroundColor: "#FF6A13",
    color: "#1F201D",
    fontSize: 10,
    fontWeight: 500,
    lineHeight: "16px",
    textAlign: "center",
  },
  label: { fontSize: 11, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" },
})
