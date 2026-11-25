"use client"

import { Fragment } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

import type { HeaderProps } from "../_contract"

const MID = "@media (max-width: 1180px)"
const PHONE = "@media (max-width: 860px)"

/** A huge, light title over a dot-separated meta line; the primary action is a black pill. */
export function Header({ title, subtitle, breadcrumb, actions = [], searchPlaceholder, user, onAction }: HeaderProps) {
  const meta = [...(breadcrumb ?? []).slice(0, -1), ...(subtitle ? [subtitle] : [])]
  return (
    <div {...stylex.props(styles.wrap)}>
      <div {...stylex.props(styles.title)}>
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
        {meta.length ? (
          <p {...stylex.props(styles.meta)}>
            {meta.map((m, i) => (
              <Fragment key={`${m}-${i}`}>
                {i > 0 ? <span aria-hidden {...stylex.props(styles.dot)} /> : null}
                <span>{m}</span>
              </Fragment>
            ))}
          </p>
        ) : null}
      </div>
      <div {...stylex.props(styles.actions)}>
        {searchPlaceholder ? (
          <label {...stylex.props(styles.search)}>
            <HugeiconsIcon icon={Search01Icon} size={17} strokeWidth={1.6} aria-hidden {...stylex.props(styles.searchIcon)} />
            <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
          </label>
        ) : null}
        {actions.map((a) => (
          <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.button, a.primary ? styles.solid : styles.outline)}>
            {a.label}
          </button>
        ))}
        {user ? <img src={user.avatar} alt={user.name} width={44} height={44} {...stylex.props(styles.avatar)} /> : null}
      </div>
    </div>
  )
}

const styles = stylex.create({
  wrap: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 20,
    flexWrap: "wrap",
    minWidth: 0,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  title: { display: "grid", gap: { default: 10, [PHONE]: 4 }, minWidth: 0 },
  h1: {
    margin: 0,
    fontSize: { default: 64, [MID]: 52, [PHONE]: 34 },
    fontWeight: { default: 400, [PHONE]: 600 },
    letterSpacing: { default: "-0.045em", [PHONE]: "-0.025em" },
    lineHeight: 1,
    overflowWrap: "anywhere",
  },
  meta: { margin: 0, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", minHeight: 24, fontSize: 15, color: "#62625C" },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: "#9C9C95", flexShrink: 0 },
  actions: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", minWidth: 0, maxWidth: "100%" },
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: 260,
    maxWidth: "100%",
    height: 44,
    paddingInline: 18,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#62625C",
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
    outline: "none",
    "::placeholder": { color: "#62625C" },
  },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: { default: 44, [PHONE]: 48 },
    paddingInline: 20,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 15,
    fontWeight: 400,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  solid: { backgroundColor: { default: "#0A0A0A", ":hover": "#2A2A2A" }, color: "#FFFFFF" },
  outline: { backgroundColor: { default: "#FFFFFF", ":hover": "#F4F4F1" }, color: "#0A0A0A" },
  avatar: { width: 44, height: 44, borderRadius: 12, objectFit: "cover", backgroundColor: "#F1F42B", flexShrink: 0 },
  searchIcon: { flexShrink: 0 },
})
