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
 * Wirecenter's pagination, built from its own controls on a white sheet: previous and next are its
 * frosted round icon buttons in the faint ink tint (38px with a 44px hit area), the pages are its quiet
 * pills (38px, 44 on phones), and the current page takes the dark ink tint of its sheet's main action.
 * On narrow phones it folds to previous · "Page 3 of 52" · next.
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
  // The quiet pill's text: ink, 14px.
  text: {
    margin: 0,
    color: "#10161A",
    fontSize: 14,
    whiteSpace: "nowrap",
  },
  summary: { fontVariantNumeric: "tabular-nums" },
  gap: { display: "inline-grid", placeItems: "center", minWidth: 20, fontWeight: 600 },
  count: {
    display: { default: "none", [NARROW]: "inline-block" },
    paddingInline: 8,
    fontWeight: 600,
    fontVariantNumeric: "tabular-nums",
  },
  // icon-button/wirecenter, "ghost" at 38: the faint ink tint, with a 44px hit area.
  round: {
    appearance: "none",
    borderWidth: 0,
    padding: 0,
    cursor: "pointer",
    borderRadius: 999,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    position: "relative",
    width: 38,
    height: 38,
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    transition: "background-color 140ms, transform 140ms",
    ":active": { transform: "scale(.95)" },
    "::after": { content: '""', position: "absolute", inset: -4 },
    backgroundColor: { default: "rgba(16,22,26,.05)", ":hover": "rgba(16,22,26,.09)" },
    color: "#10161A",
  },
  // button/wirecenter, "quiet": the faint ink tint pill.
  quiet: {
    appearance: "none",
    borderWidth: 0,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    minWidth: { default: 38, [PHONE]: 44 },
    minHeight: { default: 38, [PHONE]: 44 },
    paddingInline: 16,
    borderRadius: 999,
    fontFamily: "inherit",
    fontSize: 14,
    fontWeight: 600,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    transition: "background-color 140ms, transform 140ms",
    ":active": { transform: "scale(.97)" },
    backgroundColor: { default: "rgba(16,22,26,.05)", ":hover": "rgba(16,22,26,.09)" },
    color: "#10161A",
  },
  // button/wirecenter, "ink": the dark tint with white text.
  current: {
    backgroundColor: { default: "rgba(16,22,26,.86)", ":hover": "rgba(16,22,26,.76)" },
    color: "#FFFFFF",
  },
  disabled: { opacity: 0.45, cursor: "default", ":active": { transform: "none" } },
})
