"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { SidebarLeftIcon } from "@hugeicons/core-free-icons"

import type { SidebarItem, SidebarProps } from "../_contract"

/**
 * No surface of its own: the sidebar sits on the soft gray app frame. Items are bare 32px rows in
 * muted ink; the current page lifts onto white with the cards' own hairline. Counts sit faint at the
 * row's end. The person's card at the foot is one filled tile. The toggle folds it to a 60px icon rail.
 */
export function Sidebar({ brand, items, secondary = [], activeId, user, onSelect }: SidebarProps) {
  const [rail, setRail] = useState(false)

  const row = (item: SidebarItem) => {
    const on = item.id === activeId
    return (
      <li key={item.id}>
        <button
          type="button"
          aria-current={on ? "page" : undefined}
          aria-label={rail ? (item.badge ? `${item.label}, ${item.badge}` : item.label) : undefined}
          title={rail ? item.label : undefined}
          onClick={() => onSelect?.(item.id)}
          {...stylex.props(styles.item, rail && styles.itemRail, on && styles.itemOn)}
        >
          <span {...stylex.props(styles.icon)}>
            <HugeiconsIcon icon={item.icon} size={16} strokeWidth={1.6} aria-hidden />
          </span>
          {rail ? null : <span {...stylex.props(styles.text)}>{item.label}</span>}
          {item.badge && !rail ? <span {...stylex.props(styles.count)}>{item.badge}</span> : null}
          {item.badge && rail ? <span aria-hidden {...stylex.props(styles.dot)} /> : null}
        </button>
      </li>
    )
  }

  return (
    <aside id="linen-sidebar" {...stylex.props(styles.side, rail && styles.sideRail)}>
      <div {...stylex.props(styles.head, rail && styles.headRail)}>
        <span {...stylex.props(styles.brand, rail && styles.brandRail)} title={brand.name}>
          {brand.logo ? (
            <img src={brand.logo} alt={brand.name} height={24} {...stylex.props(styles.logo)} />
          ) : rail ? null : (
            <span {...stylex.props(styles.brandName)}>{brand.name}</span>
          )}
        </span>
        <button
          type="button"
          onClick={() => setRail((v) => !v)}
          aria-controls="linen-sidebar"
          aria-expanded={!rail}
          aria-label={rail ? "Expand sidebar" : "Collapse sidebar"}
          title={rail ? "Expand sidebar" : "Collapse sidebar"}
          {...stylex.props(styles.toggle)}
        >
          <HugeiconsIcon icon={SidebarLeftIcon} size={16} strokeWidth={1.6} aria-hidden />
        </button>
      </div>

      <nav aria-label="Main" {...stylex.props(styles.scroll)}>
        <ul {...stylex.props(styles.list)}>{items.map(row)}</ul>
      </nav>

      <div {...stylex.props(styles.foot)}>
        {secondary.length ? (
          <ul aria-label="More" {...stylex.props(styles.list)}>
            {secondary.map(row)}
          </ul>
        ) : null}
        <div {...stylex.props(styles.me, rail && styles.meRail)} title={`${user.name} · ${user.role}`}>
          <img src={user.avatar} alt={rail ? `${user.name}, ${user.role}` : ""} width={30} height={30} {...stylex.props(styles.avatar)} />
          {rail ? null : (
            <span {...stylex.props(styles.meText)}>
              <span {...stylex.props(styles.meName)}>{user.name}</span>
              <span {...stylex.props(styles.meRole)}>{user.role}</span>
            </span>
          )}
        </div>
      </div>
    </aside>
  )
}

const COARSE = "@media (pointer: coarse)"

const styles = stylex.create({
  side: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 14,
    width: 228,
    maxWidth: "100%",
    height: "100%",
    minHeight: 560,
    paddingBlock: 14,
    paddingInline: 10,
    backgroundColor: "#F5F5F6",
    color: "#2A3342",
    fontFamily: "inherit",
    transitionProperty: "width",
    transitionDuration: "220ms",
    transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)",
  },
  sideRail: { width: 60, paddingInline: 8 },
  head: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 32, marginBottom: 14 },
  headRail: { flexDirection: "column", justifyContent: "center", gap: 10 },
  brand: { display: "flex", alignItems: "center", minWidth: 0, minHeight: 32, paddingInline: 4 },
  brandRail: { paddingInline: 0, minHeight: 0 },
  brandName: { fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  logo: { display: "block", height: 24, width: "auto", maxWidth: 140 },
  toggle: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: 30,
    height: 30,
    padding: 0,
    borderWidth: 0,
    borderRadius: 8,
    backgroundColor: { default: "transparent", ":hover": "#ECECEE" },
    color: { default: "#5E6673", ":hover": "#2A3342" },
    cursor: "pointer",
    outlineColor: "#3284F6",
    outlineOffset: 1,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  scroll: { flexGrow: 1, minHeight: 0, overflowY: "auto", scrollbarWidth: "none" },
  list: { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 2, margin: 0, padding: 0, listStyle: "none" },
  item: {
    position: "relative",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
    height: { default: 32, [COARSE]: 42 },
    paddingInline: 9,
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    backgroundColor: { default: "transparent", ":hover": "#ECECEE" },
    color: { default: "#5E6673", ":hover": "#2A3342" },
    font: "inherit",
    fontSize: 13.5,
    fontWeight: 500,
    textAlign: "start",
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
    outlineColor: "#3284F6",
    outlineOffset: 1,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  itemRail: { justifyContent: "center", paddingInline: 0 },
  itemOn: {
    backgroundColor: { default: "#FFFFFF", ":hover": "#FFFFFF" },
    borderColor: "rgba(42, 51, 66, 0.075)",
    color: { default: "#2A3342", ":hover": "#2A3342" },
  },
  icon: { display: "flex", color: "inherit", flexShrink: 0 },
  text: { flexGrow: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  count: { flexShrink: 0, marginInlineStart: 6, fontSize: 11.5, fontWeight: 500, color: "#6E7480", fontVariantNumeric: "tabular-nums" },
  dot: { position: "absolute", top: 6, insetInlineEnd: 10, width: 6, height: 6, borderRadius: 999, backgroundColor: "#3284F6" },
  foot: { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 6, marginTop: "auto" },
  me: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    minWidth: 0,
    minHeight: 42,
    marginTop: 4,
    paddingBlock: 6,
    paddingInline: 8,
    borderRadius: 12,
    backgroundColor: "#ECECEE",
  },
  meRail: { justifyContent: "center", paddingInline: 0 },
  avatar: { width: 30, height: 30, flexShrink: 0, borderRadius: 999, objectFit: "cover", backgroundColor: "#F4F4F5" },
  meText: { display: "grid", minWidth: 0, lineHeight: 1.3 },
  meName: { fontSize: 13, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  meRole: { fontSize: 11.5, color: "#6E7480", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
})
