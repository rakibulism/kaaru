"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import type { BreadcrumbItem, BreadcrumbProps } from "../_contract"

/** Wallboard's trail: muted 13px levels joined by a small thin chevron. */
export function Breadcrumb({ items, onNavigate }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol {...stylex.props(s.crumbs)}>
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={item.id} {...stylex.props(s.crumb)}>
              {i > 0 ? (
                <span aria-hidden {...stylex.props(s.sep)}>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={13} strokeWidth={1.6} />
                </span>
              ) : null}
              {last ? <span aria-current="page">{item.label}</span> : <Level item={item} onNavigate={onNavigate} />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

function Level({ item, onNavigate }: { item: BreadcrumbItem; onNavigate?: (id: string) => void }) {
  return item.href ? (
    <a href={item.href} onClick={() => onNavigate?.(item.id)} {...stylex.props(s.link)}>
      {item.label}
    </a>
  ) : (
    <button type="button" onClick={() => onNavigate?.(item.id)} {...stylex.props(s.link)}>
      {item.label}
    </button>
  )
}

const s = stylex.create({
  crumbs: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", listStyle: "none", margin: 0, padding: 0, fontSize: 13, lineHeight: 1.45, color: "#6B6B70" },
  crumb: { display: "inline-flex", alignItems: "center", gap: 6 },
  sep: { display: "inline-flex" },
  link: {
    margin: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 2,
    backgroundColor: "transparent",
    color: "inherit",
    font: "inherit",
    letterSpacing: "inherit",
    textTransform: "inherit",
    textDecoration: { default: "none", ":hover": "underline" },
    textUnderlineOffset: 3,
    cursor: "pointer",
    outlineColor: "#FF6A00",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
})
