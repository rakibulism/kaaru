"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

export function TabBar({ items, activeId, onSelect }: TabBarProps) {
  return (
    <nav aria-label="Main" {...stylex.props(styles.wrap)}>
      <ul {...stylex.props(styles.tabs, styles.cols(items.length))}>
        {items.map((t) => {
          const on = t.id === activeId
          return (
            <li key={t.id} {...stylex.props(styles.li)}>
              <button
                type="button"
                aria-current={on ? "page" : undefined}
                onClick={() => onSelect?.(t.id)}
                {...stylex.props(styles.tab, on && styles.tabOn)}
              >
                <span {...stylex.props(styles.icon, on && styles.iconOn)}>
                  <HugeiconsIcon icon={t.icon} size={20} strokeWidth={1.6} aria-hidden />
                  {t.badge ? (
                    <span aria-label={`${t.badge} new`} {...stylex.props(styles.badge)}>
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
  wrap: { display: "flex", justifyContent: "center", width: "100%", fontFamily: "inherit" },
  tabs: {
    display: "grid",
    gap: 2,
    margin: 0,
    paddingBlock: 0,
    paddingInline: 6,
    listStyle: "none",
    height: 58,
    maxWidth: "100%",
    alignItems: "center",
    borderRadius: 26,
    backgroundColor: "rgba(27,34,36,0.78)",
    backdropFilter: "saturate(160%) blur(24px)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.06)",
    borderTopColor: "rgba(255,255,255,0.09)",
  },
  cols: (n: number) => ({ gridTemplateColumns: `repeat(${n}, minmax(0, 62px))` }),
  li: { minWidth: 0 },
  tab: {
    display: "grid",
    justifyItems: "center",
    alignContent: "center",
    gap: 1,
    width: "100%",
    height: 48,
    padding: 0,
    borderWidth: 0,
    borderRadius: 20,
    backgroundColor: "transparent",
    color: "#99A8A3",
    font: "inherit",
    fontSize: 10,
    lineHeight: 1.1,
    cursor: "pointer",
    outlineColor: "#3DDC68",
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  tabOn: { color: "#F2F4F3", backgroundColor: "rgba(255,255,255,0.06)" },
  icon: { position: "relative", display: "inline-grid", placeItems: "center", width: 40, height: 24, borderRadius: 999 },
  iconOn: { backgroundColor: "#1D3E2E", color: "#3DDC68" },
  badge: {
    position: "absolute",
    top: -4,
    right: 2,
    display: "inline-grid",
    placeItems: "center",
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    borderRadius: 999,
    backgroundColor: "#E65753",
    color: "#F2F4F3",
    fontSize: 10,
    lineHeight: 1,
  },
  label: { maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
})
