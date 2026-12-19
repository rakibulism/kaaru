"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons"

import type { PaginationProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const NARROW = "@media (max-width: 639px)"

/** First, last, and the current page with `siblings` each side; a gap of one page shows the page. */
function pageItems(current: number, count: number, siblings: number): (number | "gap")[] {
  const out: (number | "gap")[] = []
  for (let p = 1; p <= count; p++) {
    if (p === 1 || p === count || Math.abs(p - current) <= siblings) out.push(p)
    else if (out[out.length - 1] !== "gap") out.push("gap")
  }
  return out.map((item, i) => {
    if (item !== "gap") return item
    const before = out[i - 1] as number
    const after = out[i + 1] as number
    return after - before === 2 ? before + 1 : item
  })
}

/**
 * Dialplan's pagination, built from its own controls: previous and next are its gray icon-button discs
 * (36px, 44 on phones), the pages are its quiet gray pills, and the current page takes the peach fill
 * of its recommended-action pill. Every control presses to 97%. On narrow phones it folds to
 * previous · "Page 3 of 52" · next.
 */
export function Pagination({ page, pageCount, onPageChange, siblings = 1, label = "Pagination", summary }: PaginationProps) {
  const [current, setCurrent] = useState(page)
  const [seen, setSeen] = useState(page)
  if (page !== seen) {
    setSeen(page)
    setCurrent(page)
  }
  const count = Math.max(1, pageCount)
  const at = Math.min(Math.max(1, current), count)
  const go = (p: number) => {
    const next = Math.min(Math.max(1, p), count)
    if (next === at) return
    setCurrent(next)
    onPageChange?.(next)
  }

  return (
    <nav aria-label={label} {...stylex.props(s.nav)}>
      {summary && <p {...stylex.props(s.text, s.summary)}>{summary}</p>}
      <div {...stylex.props(s.row)}>
        <button
          type="button"
          aria-label="Previous page"
          title="Previous page"
          disabled={at <= 1}
          onClick={() => go(at - 1)}
          {...stylex.props(s.round, at <= 1 && s.disabled)}
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={18} strokeWidth={1.6} aria-hidden />
        </button>
        <ul {...stylex.props(s.pages)}>
          {pageItems(at, count, siblings).map((item, i) =>
            item === "gap" ? (
              <li key={`gap-${i}`} {...stylex.props(s.text, s.gap)}>
                …
              </li>
            ) : (
              <li key={item}>
                <button
                  type="button"
                  aria-label={`Page ${item}`}
                  aria-current={item === at ? "page" : undefined}
                  onClick={() => go(item)}
                  {...stylex.props(s.quiet, item === at && s.current)}
                >
                  {item}
                </button>
              </li>
            ),
          )}
        </ul>
        <span {...stylex.props(s.text, s.count)}>
          Page {at} of {count}
        </span>
        <button
          type="button"
          aria-label="Next page"
          title="Next page"
          disabled={at >= count}
          onClick={() => go(at + 1)}
          {...stylex.props(s.round, at >= count && s.disabled)}
        >
          <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={1.6} aria-hidden />
        </button>
      </div>
    </nav>
  )
}

const s = stylex.create({
  nav: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    minWidth: 0,
  },
  row: { display: "flex", alignItems: "center", gap: 6, minWidth: 0 },
  pages: {
    display: { default: "flex", [NARROW]: "none" },
    alignItems: "center",
    gap: 6,
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  // The quiet button's text: ink, 13px (14 on phones).
  text: {
    margin: 0,
    color: "#232322",
    fontSize: { default: 13, [PHONE]: 14 },
    whiteSpace: "nowrap",
  },
  summary: { fontVariantNumeric: "tabular-nums" },
  gap: { display: "inline-grid", placeItems: "center", minWidth: 20 },
  count: {
    display: { default: "none", [NARROW]: "inline-block" },
    paddingInline: 8,
    fontVariantNumeric: "tabular-nums",
  },
  // icon-button/dialplan, "ghost": the gray disc.
  round: {
    appearance: "none",
    borderWidth: 0,
    padding: 0,
    cursor: "pointer",
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    width: { default: 36, [PHONE]: 44 },
    height: { default: 36, [PHONE]: 44 },
    borderRadius: 999,
    backgroundColor: { default: "#ECECEB", ":hover": "#E2E2E1" },
    color: "#232322",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    ":active": { transform: "scale(0.97)" },
    outline: { default: "none", ":focus-visible": "2px solid #232322" },
    outlineOffset: 2,
  },
  // button/dialplan, "quiet": the gray pill.
  quiet: {
    appearance: "none",
    borderWidth: 0,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    minWidth: { default: 34, [PHONE]: 44 },
    height: { default: 34, [PHONE]: 44 },
    paddingInline: { default: 14, [PHONE]: 16 },
    borderRadius: 999,
    backgroundColor: { default: "#ECECEB", ":hover": "#E2E2E1" },
    color: "#232322",
    fontFamily: "inherit",
    fontSize: { default: 13, [PHONE]: 14 },
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    ":active": { transform: "scale(0.97)" },
    outline: { default: "none", ":focus-visible": "2px solid #232322" },
    outlineOffset: 2,
  },
  // button/dialplan, "accent": the peach fill and its weight.
  current: {
    backgroundColor: { default: "#FDE3D3", ":hover": "#FBD5C0" },
    fontWeight: 500,
  },
  disabled: { opacity: 0.45, cursor: "default", ":active": { transform: "none" } },
})
