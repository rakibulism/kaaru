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
 * Tieline's pagination, built from its own controls: previous and next are its 40px hairline round
 * buttons (44 on phones), the pages are its near-white hairline toolbar pills, and the current page
 * takes the black fill of its ink pill. Every control presses to 97%. On narrow phones it folds to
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
  row: { display: "flex", alignItems: "center", gap: 8, minWidth: 0 },
  pages: {
    display: { default: "flex", [NARROW]: "none" },
    alignItems: "center",
    gap: 8,
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  // The quiet pill's text: ink, 13px.
  text: {
    margin: 0,
    color: "#0E0E0C",
    fontSize: 13,
    lineHeight: 1.45,
    whiteSpace: "nowrap",
  },
  summary: { fontVariantNumeric: "tabular-nums" },
  gap: { display: "inline-grid", placeItems: "center", minWidth: 20 },
  count: {
    display: { default: "none", [NARROW]: "inline-block" },
    paddingInline: 8,
    fontVariantNumeric: "tabular-nums",
  },
  // icon-button/tieline, "ghost": the hairline round button.
  round: {
    boxSizing: "border-box",
    flexShrink: 0,
    width: { default: 40, [PHONE]: 44 },
    height: { default: 40, [PHONE]: 44 },
    padding: 0,
    display: "inline-grid",
    placeItems: "center",
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E8E7E1",
    backgroundColor: { default: "transparent", ":hover": "#F0EFEA" },
    color: "#0E0E0C",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(0.97)" },
    outline: { default: "none", ":focus-visible": "2px solid #A673EE" },
    outlineOffset: 2,
    opacity: { default: 1, ":disabled": 0.5 },
  },
  // button/tieline, "quiet": the near-white hairline pill.
  quiet: {
    boxSizing: "border-box",
    fontFamily: "inherit",
    lineHeight: 1.45,
    outline: { default: "none", ":focus-visible": "2px solid #A673EE" },
    outlineOffset: 2,
    opacity: { default: 1, ":disabled": 0.5 },
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    minWidth: { default: 40, [PHONE]: 44 },
    height: { default: 40, [PHONE]: 44 },
    paddingInline: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E8E7E1",
    backgroundColor: { default: "#FCFCFA", ":hover": "#F0EFEA" },
    color: "#0E0E0C",
    fontSize: 13,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
    cursor: "pointer",
    transform: { default: null, ":active": "scale(0.97)" },
  },
  // button/tieline, "ink": the black pill and its weight; its edge matches the fill, as icon-button "solid" draws it.
  current: {
    backgroundColor: { default: "#0E0E0C", ":hover": "#2B2B27" },
    borderColor: "#0E0E0C",
    color: "#FFFFFF",
    fontWeight: 500,
  },
  disabled: { opacity: 0.5 },
})
