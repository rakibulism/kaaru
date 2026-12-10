"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const MOBILE = "@media (max-width: 767px)"

const TONE_WORD: Record<NonNullable<ListItem["tone"]>, string> = {
  critical: "Needs action now",
  warning: "Needs a look soon",
  positive: "Done",
  neutral: "",
}

/**
 * White rows on a soft blue tray, 8px in from the card edge. Each row: what it is and a quiet line of
 * what is at stake, then the figure in the one chip shape (hatched for now, light blue for soon, gray for
 * later) and a small pill for the row's own action.
 */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.headText)}>
          <h2 {...stylex.props(s.title)}>{title}</h2>
          <p {...stylex.props(s.subtitle)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(s.textLink)}>
            {action}
            <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.6} color="currentColor" aria-hidden />
          </button>
        ) : null}
      </header>
      <div {...stylex.props(s.tray)}>
        <ul {...stylex.props(s.rows)}>
          {items.map((it) => {
            const word = it.tone ? TONE_WORD[it.tone] : ""
            return (
              <li key={it.id} {...stylex.props(s.row, it.tone === "positive" && s.rowDone)}>
                <span {...stylex.props(s.text)}>
                  <span {...stylex.props(s.what)}>
                    {it.title}
                    {word ? <span {...stylex.props(s.sr)}>. {word}</span> : null}
                  </span>
                  <span {...stylex.props(s.meta)}>{it.meta}</span>
                </span>
                {it.value || it.action ? (
                  <span {...stylex.props(s.end)}>
                    {it.value ? (
                      <span
                        {...stylex.props(
                          s.chip,
                          it.tone === "critical" ? s.over : it.tone === "warning" ? s.soon : s.later,
                        )}
                      >
                        {it.value}
                      </span>
                    ) : null}
                    {it.action ? (
                      <button type="button" onClick={() => onItemAction?.(it.id)} {...stylex.props(s.button)}>
                        {it.action}
                      </button>
                    ) : null}
                  </span>
                ) : null}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 0,
    width: "100%",
    boxSizing: "border-box",
    minWidth: 0,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.075)",
    backgroundColor: "#FFFFFF",
    color: "#2A3342",
    fontFamily: "inherit",
  },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 12,
    paddingTop: 18,
    paddingInline: 20,
    paddingBottom: 14,
  },
  headText: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0, flexGrow: 1, flexBasis: 0 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, color: "#2A3342", letterSpacing: "-0.01em", lineHeight: 1.3 },
  subtitle: { margin: 0, fontSize: 12.5, color: "#6E7480", lineHeight: 1.4 },
  textLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    padding: 0,
    minHeight: { default: 24, "@media (pointer: coarse)": 44 },
    borderWidth: 0,
    backgroundColor: "transparent",
    color: { default: "#2A3342", ":hover": "#5E6673" },
    fontFamily: "inherit",
    fontSize: 13,
    fontWeight: 500,
    textDecoration: "underline",
    textUnderlineOffset: 3,
    textDecorationColor: "rgba(42,51,66,0.11)",
    whiteSpace: "nowrap",
    cursor: "pointer",
    borderRadius: 4,
    outline: { default: "none", ":focus-visible": "2px solid rgba(29,81,141,0.35)" },
    outlineOffset: 2,
  },
  tray: {
    marginInline: { default: 8, [MOBILE]: 6 },
    marginBottom: { default: 8, [MOBILE]: 6 },
    padding: { default: 6, [MOBILE]: 4 },
    borderRadius: 14,
    backgroundColor: "#F5F7FA",
  },
  rows: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 2 },
  row: {
    display: "flex",
    alignItems: { default: "center", [MOBILE]: "flex-start" },
    flexDirection: { default: "row", [MOBILE]: "column" },
    flexWrap: "wrap",
    columnGap: 12,
    rowGap: 8,
    minHeight: 44,
    paddingBlock: 10,
    paddingInline: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.04)",
    backgroundColor: "#FFFFFF",
  },
  rowDone: { color: "#5E6673" },
  text: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0, flexGrow: 1, flexBasis: { default: 220, [MOBILE]: "auto" }, lineHeight: 1.4 },
  what: { fontSize: 13.5, fontWeight: 500, textWrap: "pretty" },
  meta: { fontSize: 12.5, color: "#5E6673", textWrap: "pretty" },
  end: { display: "flex", alignItems: "center", gap: 10, flexShrink: 0, flexWrap: "wrap" },
  chip: {
    display: "inline-block",
    paddingBlock: 3,
    paddingInline: 8,
    borderRadius: 7,
    fontSize: 12,
    lineHeight: 1.35,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  over: {
    color: "#2A3342",
    fontWeight: 600,
    backgroundColor: "rgba(29,81,141,0.07)",
    backgroundImage: "repeating-linear-gradient(135deg, rgba(29,81,141,0.12) 0 1px, transparent 1px 6px)",
  },
  soon: { color: "#2A3342", fontWeight: 500, backgroundColor: "#EAF2FE" },
  later: { color: "#5E6673", backgroundColor: "#F4F4F5" },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: { default: 28, "@media (pointer: coarse)": 44 },
    paddingInline: 12,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.075)",
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F4F4F5" },
    color: "#2A3342",
    fontFamily: "inherit",
    fontSize: 12.5,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
    outline: { default: "none", ":focus-visible": "2px solid rgba(29,81,141,0.35)" },
    outlineOffset: 2,
  },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
