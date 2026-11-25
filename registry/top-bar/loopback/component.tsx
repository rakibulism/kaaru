"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

const NARROW = "@media (max-width: 860px)"

export function TopBar({ workspace, searchPlaceholder, actions, user, onAction, nav, activeNavId, onNavigate }: TopBarProps) {
  return (
    <header {...stylex.props(styles.bar)}>
      <button type="button" onClick={() => onAction?.("workspace")} {...stylex.props(styles.account)}>
        <span aria-hidden {...stylex.props(styles.dot)} />
        <span {...stylex.props(styles.accountName)}>{workspace}</span>
        <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={1.6} aria-hidden />
      </button>

      {nav?.length ? (
        <nav aria-label="Sections" {...stylex.props(styles.nav)}>
          <ul {...stylex.props(styles.group)}>
            {nav.map((n) => {
              const on = n.id === activeNavId
              return (
                <li key={n.id} {...stylex.props(styles.li)}>
                  <button
                    type="button"
                    aria-current={on ? "page" : undefined}
                    onClick={() => onNavigate?.(n.id)}
                    {...stylex.props(styles.item, on && styles.itemOn)}
                  >
                    {n.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      ) : null}

      <div {...stylex.props(styles.right)}>
        <label {...stylex.props(styles.search)}>
          <HugeiconsIcon icon={Search01Icon} size={17} strokeWidth={1.6} aria-hidden {...stylex.props(styles.searchIcon)} />
          <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
        </label>
        {actions.map((a) => (
          <button key={a.id} type="button" aria-label={a.badge ? `${a.label}, ${a.badge} unread` : a.label} title={a.label} onClick={() => onAction?.(a.id)} {...stylex.props(styles.circle)}>
            <HugeiconsIcon icon={a.icon} size={17} strokeWidth={1.6} aria-hidden />
            {a.badge ? <span aria-hidden {...stylex.props(styles.unread)} /> : null}
          </button>
        ))}
        <span {...stylex.props(styles.user)}>
          <img src={user.avatar} alt="" width={40} height={40} {...stylex.props(styles.avatar)} />
          <span {...stylex.props(styles.who)}>
            <span {...stylex.props(styles.name)}>{user.name}</span>
            <span {...stylex.props(styles.role)}>{user.role}</span>
          </span>
        </span>
      </div>
    </header>
  )
}

const styles = stylex.create({
  bar: {
    boxSizing: "border-box",
    width: "100%",
    display: "grid",
    gridTemplateColumns: { default: "auto minmax(0, 1fr) auto", [NARROW]: "minmax(0, 1fr) auto" },
    gridTemplateAreas: { default: '"ws nav right"', [NARROW]: '"ws right" "nav nav"' },
    alignItems: "center",
    columnGap: { default: 24, [NARROW]: 12 },
    rowGap: 12,
    paddingBlock: { default: 20, [NARROW]: 14 },
    paddingInline: { default: 32, [NARROW]: 16 },
    backgroundColor: "#F6F6F6",
    color: "#0A0A0A",
    fontFamily: "inherit",
    fontSize: 14,
  },
  account: {
    gridArea: "ws",
    justifySelf: "start",
    boxSizing: "border-box",
    maxWidth: "100%",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    minWidth: 0,
    height: 40,
    paddingInline: 14,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F1F1F1" },
    color: "#0A0A0A",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  dot: { width: 8, height: 8, flexShrink: 0, borderRadius: 999, backgroundColor: "#76FB91", outlineWidth: 1, outlineStyle: "solid", outlineColor: "rgba(10,10,10,.12)" },
  accountName: { minWidth: 0, maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis" },
  right: { gridArea: "right", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, flexShrink: 0 },
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: { default: 260, "@media (max-width: 1080px)": 40 },
    height: 40,
    paddingInline: { default: 14, "@media (max-width: 1080px)": 11 },
    flexShrink: 0,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#0A0A0A",
    overflow: "hidden",
    cursor: "text",
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#0A0A0A",
    font: "inherit",
    fontSize: 14,
    fontWeight: 300,
    outline: "none",
    "::placeholder": { color: "#5A5A5A" },
  },
  circle: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 40,
    height: 40,
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F1F1F1" },
    color: "#0A0A0A",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  unread: { position: "absolute", top: 10, right: 11, width: 7, height: 7, borderRadius: 999, backgroundColor: "#F54E46", outlineWidth: 2, outlineStyle: "solid", outlineColor: "#FFFFFF" },
  user: { display: "flex", alignItems: "center", gap: 10, marginLeft: 4, flexShrink: 0 },
  avatar: { width: 40, height: 40, borderRadius: 999, objectFit: "cover", backgroundColor: "#0A0A0A" },
  who: { display: { default: "grid", "@media (max-width: 1180px)": "none" }, lineHeight: 1.2 },
  name: { fontSize: 14, fontWeight: 500, whiteSpace: "nowrap" },
  role: { fontSize: 12, fontWeight: 300, color: "#0A0A0A" },
  searchIcon: { flexShrink: 0 },
  /** The section links as one pill group in a gray well, the current one a black pill. Scrolls when it runs out of room. */
  nav: { gridArea: "nav", minWidth: 0, display: "flex", justifyContent: { default: "center", "@media (max-width: 1360px)": "flex-start" }, overflowX: "auto", scrollbarWidth: "none" },
  group: { display: "inline-flex", gap: 2, margin: 0, padding: 4, listStyle: "none", borderRadius: 999, backgroundColor: "#E9E9E9" },
  li: { display: "flex" },
  item: {
    display: "flex",
    alignItems: "center",
    height: 36,
    paddingInline: 13,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "rgba(10,10,10,.06)" },
    color: { default: "#5A5A5A", ":hover": "#0A0A0A" },
    font: "inherit",
    fontSize: 13,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#0A0A0A",
    outlineOffset: -2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  itemOn: { backgroundColor: { default: "#0A0A0A", ":hover": "#0A0A0A" }, color: { default: "#FFFFFF", ":hover": "#FFFFFF" }, fontWeight: 500 },
})
