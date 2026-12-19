"use client"

import * as stylex from "@stylexjs/stylex"

import type { BreadcrumbItem, BreadcrumbProps } from "../_contract"

/** Busylamp's trail: an 11px uppercase mono kicker, levels split by a padded middle dot. */
export function Breadcrumb({ items, onNavigate }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol {...stylex.props(s.crumbs)}>
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={item.id} {...stylex.props(s.crumb)}>
              {i > 0 ? <span aria-hidden {...stylex.props(s.sep)}>·</span> : null}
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
  crumbs: {
    display: "flex",
    flexWrap: "wrap",
    margin: 0,
    padding: 0,
    listStyle: "none",
    fontFamily: '"Geist Mono", ui-monospace, Menlo, monospace',
    fontSize: 11,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#5D5F66",
    lineHeight: 1.3,
  },
  crumb: { display: "inline-flex" },
  sep: { paddingInline: 6 },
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
    outlineColor: "#111214",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
})
