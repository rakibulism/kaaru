"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { TopBarProps } from "../_contract"

/**
 * A plain white 54px bar on one hairline. The workspace name leads, section links follow with a short
 * blue bar under the current one, then small outlined pill tools and the person's role and photo.
 */
export function TopBar({ workspace, searchPlaceholder, actions, user, onAction, nav, activeNavId, onNavigate }: TopBarProps) {
  return (
    <header {...stylex.props(styles.bar)}>
      <span {...stylex.props(styles.brand)}>{workspace}</span>

      {nav?.length ? (
        <nav aria-label="Sections" {...stylex.props(styles.nav)}>
          {nav.map((n) => {
            const on = n.id === activeNavId
            return (
              <button
                key={n.id}
                type="button"
                aria-current={on ? "page" : undefined}
                onClick={() => onNavigate?.(n.id)}
                {...stylex.props(styles.navItem, on && styles.navItemOn)}
              >
                {n.label}
              </button>
            )
          })}
        </nav>
      ) : (
        <span {...stylex.props(styles.grow)} />
      )}

      <div {...stylex.props(styles.tools)}>
        <button type="button" onClick={() => onAction?.("search")} aria-label={searchPlaceholder} title={searchPlaceholder} {...stylex.props(styles.tool)}>
          <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} aria-hidden />
        </button>
        {actions.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => onAction?.(a.id)}
            aria-label={a.badge ? `${a.label}, ${a.badge} new` : a.label}
            title={a.label}
            {...stylex.props(styles.tool)}
          >
            <HugeiconsIcon icon={a.icon} size={16} strokeWidth={1.6} aria-hidden />
            {a.badge ? <span aria-hidden {...stylex.props(styles.dot)} /> : null}
          </button>
        ))}
      </div>

      <div {...stylex.props(styles.me)} title={`${user.name} · ${user.role}`}>
        <span {...stylex.props(styles.role)}>{user.role}</span>
        <img src={user.avatar} alt={user.name} width={28} height={28} {...stylex.props(styles.avatar)} />
      </div>
    </header>
  )
}

const styles = stylex.create({
  bar: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: { default: 16, "@media (max-width: 640px)": 10 },
    width: "100%",
    height: 54,
    paddingInline: { default: 24, "@media (max-width: 640px)": 14 },
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(42, 51, 66, 0.075)",
    color: "#2A3342",
    fontFamily: "inherit",
  },
  brand: { flexShrink: 0, fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em", whiteSpace: "nowrap", maxWidth: "36vw", overflow: "hidden", textOverflow: "ellipsis" },
  grow: { flexGrow: 1 },
  nav: { display: "flex", alignItems: "stretch", alignSelf: "stretch", gap: 2, flexGrow: 1, minWidth: 0, overflowX: "auto", scrollbarWidth: "none" },
  navItem: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
    paddingBlock: 0,
    paddingInline: 10,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: { default: "#5E6673", ":hover": "#2A3342" },
    font: "inherit",
    fontSize: 13.5,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "color",
    transitionDuration: "140ms",
    outlineColor: "#3284F6",
    outlineOffset: -4,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  navItemOn: {
    color: { default: "#2A3342", ":hover": "#2A3342" },
    "::after": { content: '""', position: "absolute", insetInline: 10, bottom: 0, height: 2, borderRadius: 2, backgroundColor: "#3284F6" },
  },
  tools: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 },
  tool: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    width: 30,
    height: 30,
    padding: 0,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42, 51, 66, 0.075)",
    backgroundColor: { default: "#FFFFFF", ":hover": "#F4F4F5" },
    color: "#2A3342",
    cursor: "pointer",
    outlineColor: "#3284F6",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  dot: {
    position: "absolute",
    top: 5,
    insetInlineEnd: 5,
    boxSizing: "border-box",
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: "#3284F6",
    borderWidth: 1.5,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
  },
  me: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0 },
  role: { fontSize: 12.5, color: "#5E6673", whiteSpace: "nowrap", display: { default: "inline", "@media (max-width: 1279px)": "none" } },
  avatar: { width: 28, height: 28, borderRadius: 999, objectFit: "cover", backgroundColor: "#F4F4F5" },
})
