"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { HeaderProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** Two-tone heading: the page in ink over the workspace in light gray, a small meta line, and pill actions bottom-right. */
export function Header({ title, subtitle, breadcrumb, actions = [], searchPlaceholder, user, onAction }: HeaderProps) {
  const context = breadcrumb?.filter((c) => c !== title).join(" · ")
  return (
    <header {...stylex.props(styles.wrap)}>
      <div {...stylex.props(styles.titleBlock)}>
        <h1 {...stylex.props(styles.h1)}>
          <span>{title}</span>
          {context ? <span {...stylex.props(styles.h1Rest)}>{context}</span> : null}
        </h1>
        {subtitle ? <p {...stylex.props(styles.meta)}>{subtitle}</p> : null}
      </div>

      <div {...stylex.props(styles.controls)}>
        {searchPlaceholder || user ? (
          <div {...stylex.props(styles.row)}>
            {searchPlaceholder ? (
              <label {...stylex.props(styles.search)}>
                <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.6} aria-hidden="true" {...stylex.props(styles.searchIcon)} />
                <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
              </label>
            ) : null}
            {user ? <img src={user.avatar} alt={user.name} title={user.name} width={44} height={44} {...stylex.props(styles.avatar)} /> : null}
          </div>
        ) : null}
        {actions.length ? (
          <div {...stylex.props(styles.row)}>
            {actions.map((a) => (
              <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.pill, !a.primary && styles.pillLight)}>
                {a.primary ? <HugeiconsIcon icon={Add01Icon} size={17} strokeWidth={1.6} aria-hidden="true" /> : null}
                {a.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </header>
  )
}

const styles = stylex.create({
  wrap: {
    display: "flex",
    alignItems: { default: "flex-end", [PHONE]: "stretch" },
    justifyContent: "space-between",
    flexDirection: { default: "row", [PHONE]: "column" },
    flexWrap: "wrap",
    gap: { default: 24, [PHONE]: 16 },
    paddingTop: { default: 18, [PHONE]: 8 },
    paddingBottom: { default: 26, [PHONE]: 18 },
    paddingInline: { default: 28, [PHONE]: 16 },
    backgroundColor: "#EDEEEF",
    color: "#151515",
    fontFamily: "inherit",
    minWidth: 0,
  },
  titleBlock: { display: "grid", gap: 10, minWidth: 0 },
  h1: {
    margin: 0,
    display: "grid",
    fontSize: { default: 52, [PHONE]: 34 },
    fontWeight: 400,
    letterSpacing: "-0.04em",
    lineHeight: { default: 0.98, [PHONE]: 1.05 },
    overflowWrap: "anywhere",
  },
  h1Rest: {
    color: { default: "#8A8D92", [PHONE]: "#5F6267" },
    fontSize: { default: 52, [PHONE]: 17 },
    letterSpacing: { default: "-0.04em", [PHONE]: "-0.01em" },
    fontWeight: { default: 300, [PHONE]: 500 },
    marginTop: { default: 0, [PHONE]: 6 },
  },
  meta: { margin: 0, fontSize: 13, fontWeight: 500, color: "#5F6267" },
  controls: { display: "grid", gap: 12, justifyItems: { default: "end", [PHONE]: "stretch" }, minWidth: 0 },
  row: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: 10, minWidth: 0, justifyContent: { default: "flex-end", [PHONE]: "flex-start" } },
  search: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    flex: { default: "0 1 300px", [PHONE]: "1 1 200px" },
    minWidth: 0,
    height: 44,
    paddingInline: 16,
    boxSizing: "border-box",
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E1E2E4",
    backgroundColor: "#FFFFFF",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-within": "solid" },
    outlineWidth: 2,
  },
  searchIcon: { flexShrink: 0, color: "#5F6267" },
  input: {
    flex: 1,
    minWidth: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#151515",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    outline: "none",
    "::placeholder": { color: "#5F6267" },
  },
  avatar: { display: "block", flexShrink: 0, borderRadius: 999, objectFit: "cover", backgroundColor: "#F3F3F4" },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    minHeight: 44,
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#151515",
    borderRadius: 999,
    backgroundColor: { default: "#151515", ":hover": "#2C2C2C" },
    color: "#FFFFFF",
    font: "inherit",
    fontSize: 14,
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.97)" },
    transitionProperty: "transform, background-color",
    transitionDuration: "140ms",
  },
  pillLight: {
    backgroundColor: { default: "#FFFFFF", ":hover": "#F3F3F4" },
    borderColor: "#E1E2E4",
    color: "#151515",
  },
})
