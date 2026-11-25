"use client"

import { Fragment } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon, Search01Icon } from "@hugeicons/core-free-icons"

import type { HeaderProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** A light 44px title over a slash breadcrumb; the primary action is an ink pill ending in a white round arrow. */
export function Header({ title, subtitle, breadcrumb, actions = [], searchPlaceholder, user, onAction }: HeaderProps) {
  return (
    <div {...stylex.props(styles.wrap)}>
      <div {...stylex.props(styles.top)}>
        <div {...stylex.props(styles.title)}>
          <h1 {...stylex.props(styles.h1)}>{title}</h1>
          {breadcrumb?.length ? (
            <nav aria-label="Breadcrumb">
              <ol {...stylex.props(styles.crumb)}>
                {breadcrumb.map((c, i) => (
                  <Fragment key={`${c}-${i}`}>
                    {i > 0 ? (
                      <li aria-hidden {...stylex.props(styles.slash)}>
                        /
                      </li>
                    ) : null}
                    <li aria-current={i === breadcrumb.length - 1 ? "page" : undefined} {...stylex.props(styles.crumbItem)}>
                      {c}
                    </li>
                  </Fragment>
                ))}
              </ol>
            </nav>
          ) : null}
        </div>
        <div {...stylex.props(styles.actions)}>
          {actions.map((a) =>
            a.primary ? (
              <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.button, styles.cta)}>
                {a.label}
                <span aria-hidden {...stylex.props(styles.arrow)}>
                  <HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={2} />
                </span>
              </button>
            ) : (
              <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.button, styles.outline)}>
                {a.label}
              </button>
            ),
          )}
          {user ? <img src={user.avatar} alt={user.name} width={42} height={42} {...stylex.props(styles.avatar)} /> : null}
        </div>
      </div>
      {subtitle || searchPlaceholder ? (
        <div {...stylex.props(styles.controls)}>
          {searchPlaceholder ? (
            <label {...stylex.props(styles.search)}>
              <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.6} aria-hidden {...stylex.props(styles.searchIcon)} />
              <input type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} {...stylex.props(styles.input)} />
            </label>
          ) : null}
          {subtitle ? (
            <p {...stylex.props(styles.fresh)}>
              <span aria-hidden {...stylex.props(styles.dot)} />
              {subtitle}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

const styles = stylex.create({
  wrap: { boxSizing: "border-box", width: "100%", display: "grid", gap: { default: 22, [PHONE]: 14 }, color: "#0C0C0E", fontFamily: "inherit" },
  top: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16, flexWrap: "wrap" },
  title: { display: "grid", gap: { default: 8, [PHONE]: 4 }, minWidth: 0 },
  h1: {
    margin: 0,
    fontSize: { default: 44, [PHONE]: 34 },
    fontWeight: { default: 300, [PHONE]: 700 },
    letterSpacing: { default: "-0.035em", [PHONE]: "-0.025em" },
    lineHeight: 1.05,
    overflowWrap: "anywhere",
  },
  crumb: { listStyle: "none", margin: 0, padding: 0, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", fontSize: 13, color: "#66666C" },
  crumbItem: { whiteSpace: "nowrap" },
  slash: { color: "#9A9AA0" },
  actions: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", minWidth: 0 },
  button: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: { default: 42, [PHONE]: 48 },
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: { default: 14, [PHONE]: 15 },
    fontWeight: 500,
    letterSpacing: "-0.005em",
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color, transform, border-color",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.97)" },
    outlineColor: "#1754EA",
    outlineOffset: 2,
  },
  outline: { borderColor: "#E6E6EA", backgroundColor: { default: "#FFFFFF", ":hover": "#F5F5F7" }, color: "#0C0C0E" },
  cta: { paddingRight: 5, gap: 12, backgroundColor: { default: "#0C0C0E", ":hover": "#2A2A2E" }, color: "#FFFFFF" },
  arrow: { display: "inline-grid", placeItems: "center", width: 32, height: 32, borderRadius: 999, backgroundColor: "#FFFFFF", color: "#0C0C0E" },
  avatar: { width: 42, height: 42, borderRadius: 999, objectFit: "cover", backgroundColor: "#EBFE64", flexShrink: 0 },
  controls: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", minWidth: 0 },
  search: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: 300,
    maxWidth: "100%",
    height: 42,
    paddingInline: 14,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E6E6EA",
    color: "#66666C",
    cursor: "text",
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#0C0C0E",
    font: "inherit",
    fontSize: 14,
    outline: "none",
    "::placeholder": { color: "#66666C" },
  },
  fresh: { margin: 0, display: "flex", alignItems: "center", gap: 8, marginLeft: { default: "auto", [PHONE]: 0 }, fontSize: 13, color: "#66666C" },
  dot: { boxSizing: "content-box", width: 8, height: 8, borderRadius: 999, backgroundColor: "#5CD786", borderWidth: 3, borderStyle: "solid", borderColor: "#E4F7EA", flexShrink: 0 },
  searchIcon: { flexShrink: 0 },
})
