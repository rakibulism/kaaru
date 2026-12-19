"use client"

import * as stylex from "@stylexjs/stylex"

import type { BreadcrumbItem, BreadcrumbProps } from "../_contract"

/** Whisper's trail: one 14px line of muted levels joined by middle dots, ending on the current page in ink. */
export function Breadcrumb({ items, onNavigate }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol {...stylex.props(s.crumb)}>
        {items.map((item, i) =>
          i === items.length - 1 ? (
            <li key={item.id} {...stylex.props(s.item)}>
              <span aria-current="page" {...stylex.props(s.crumbOn)}>
                {item.label}
              </span>
            </li>
          ) : (
            <li key={item.id} {...stylex.props(s.item)}>
              <Level item={item} onNavigate={onNavigate} />
              <span aria-hidden> · </span>
            </li>
          ),
        )}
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
  crumb: { margin: 0, padding: 0, listStyle: "none", fontSize: 14, color: "#3E3D52" },
  item: { display: "inline" },
  crumbOn: { color: "#15142A", fontWeight: 500 },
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
    outlineColor: "#1E63E0",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
})
