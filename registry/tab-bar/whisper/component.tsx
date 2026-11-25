"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { TabBarProps } from "../_contract"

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
                aria-label={it.badge ? `${it.label}, ${it.badge} new` : undefined}
                onClick={() => onSelect?.(it.id)}
                {...stylex.props(styles.tab, on && styles.on)}
              >
                <span {...stylex.props(styles.glyph)}>
                  <HugeiconsIcon icon={it.icon} size={21} strokeWidth={1.6} aria-hidden />
                  {on ? <span aria-hidden {...stylex.props(styles.ember)} /> : null}
                  {it.badge && !on ? (
                    <span aria-hidden {...stylex.props(styles.badge)}>
                      {it.badge > 9 ? "9+" : it.badge}
                    </span>
                  ) : null}
                </span>
                <span {...stylex.props(styles.label, on && styles.labelOn)}>{it.label}</span>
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
    width: "min(420px, 100%)",
    marginInline: "auto",
    padding: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E2E2E9",
    backgroundColor: "rgba(255,255,255,.8)",
    backdropFilter: "saturate(180%) blur(22px)",
    WebkitBackdropFilter: "saturate(180%) blur(22px)",
    boxSizing: "border-box",
    color: "#5D5C70",
    fontFamily: "inherit",
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "flex", gap: 0 },
  li: { flex: "1 1 0", minWidth: 0 },
  liOn: { flex: "0 0 auto" },
  tab: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    width: "100%",
    minHeight: 54,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "#5D5C70",
    font: "inherit",
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    touchAction: "manipulation",
    transitionProperty: "background-color, color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.94)" },
    outlineColor: "#1E63E0",
    outlineOffset: 2,
  },
  on: { flexDirection: "row", gap: 6, paddingInline: 14, color: "#FFFFFF", backgroundColor: "#17162B" },
  glyph: { position: "relative", display: "inline-flex" },
  ember: {
    position: "absolute",
    top: -3,
    right: -5,
    width: 8,
    height: 8,
    borderRadius: 999,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#17162B",
    backgroundColor: "#2F7CF6",
    boxSizing: "content-box",
  },
  badge: {
    position: "absolute",
    top: -5,
    right: -9,
    minWidth: 16,
    height: 16,
    paddingInline: 4,
    borderRadius: 999,
    backgroundColor: "#2F7CF6",
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: 500,
    lineHeight: "16px",
    textAlign: "center",
    boxSizing: "border-box",
  },
  label: { fontSize: 10, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" },
  labelOn: { fontSize: 13 },
})
