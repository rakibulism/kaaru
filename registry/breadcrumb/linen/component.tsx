"use client"

import * as stylex from "@stylexjs/stylex"

import type { BreadcrumbItem, BreadcrumbProps } from "../_contract"

const NARROW = "@media (max-width: 1023px)"

/**
 * Linen's trail: one quiet 13px line that never wraps, with faint slashes. The top level is muted, the
 * rest medium ink; the current page trims with an ellipsis, and under 1024px only the last two levels show.
 */
export function Breadcrumb({ items, onNavigate }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" {...stylex.props(s.crumbs)}>
      <ol {...stylex.props(s.trail)}>
        {items.map((item, i) => {
          const last = i === items.length - 1
          const look = last ? s.crumbNow : i === 0 ? s.crumbUnit : s.crumb
          return (
            <li key={item.id} {...stylex.props(s.crumbItem, i < items.length - 2 && s.crumbFar)}>
              {i > 0 ? (
                <span aria-hidden {...stylex.props(s.sep)}>
                  /
                </span>
              ) : null}
              {last ? (
                <span aria-current="page" {...stylex.props(look)}>
                  {item.label}
                </span>
              ) : (
                <Level item={item} onNavigate={onNavigate} look={look} />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

function Level({ item, onNavigate, look }: { item: BreadcrumbItem; onNavigate?: (id: string) => void; look: stylex.StyleXStyles }) {
  return item.href ? (
    <a href={item.href} onClick={() => onNavigate?.(item.id)} {...stylex.props(s.link, look)}>
      {item.label}
    </a>
  ) : (
    <button type="button" onClick={() => onNavigate?.(item.id)} {...stylex.props(s.link, look)}>
      {item.label}
    </button>
  )
}

const s = stylex.create({
  crumbs: { flexGrow: 1, minWidth: 0 },
  trail: { display: "flex", alignItems: "center", gap: 7, margin: 0, padding: 0, listStyle: "none", fontSize: 13, whiteSpace: "nowrap", overflow: "hidden" },
  crumbItem: { display: "flex", alignItems: "center", gap: 7, minWidth: 0 },
  crumbFar: { display: { default: "flex", [NARROW]: "none" } },
  sep: { color: "#6E7480", opacity: 0.55 },
  crumbUnit: { color: "#5E6673" },
  crumb: { color: "#2A3342", fontWeight: 500 },
  crumbNow: { color: "#2A3342", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis" },
  link: {
    margin: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 2,
    backgroundColor: "transparent",
    font: "inherit",
    letterSpacing: "inherit",
    textTransform: "inherit",
    textDecoration: { default: "none", ":hover": "underline" },
    textUnderlineOffset: 3,
    cursor: "pointer",
    outlineColor: "#3284F6",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
})
