"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const WORD: Record<NonNullable<ListItem["tone"]>, string> = { positive: "OK", warning: "Check", critical: "Action", neutral: "Info" }

/** Rounded gray pill rows in a white tile: label over a muted value, a dot-and-word state badge and a chevron. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  const [first, ...rest] = title.split(" ")
  return (
    <section aria-label={title} {...stylex.props(styles.panel)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 {...stylex.props(styles.title)}>
            <span>{first}</span>
            {rest.length ? <span {...stylex.props(styles.titleRest)}> {rest.join(" ")}</span> : null}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.viewAll)}>
            {action}
          </button>
        ) : null}
      </header>
      <ul {...stylex.props(styles.rows)}>
        {items.map((item) => {
          const tone = item.tone ?? "neutral"
          const body = (
            <>
              <span {...stylex.props(styles.rowMain)}>
                <span {...stylex.props(styles.rowLabel)}>{item.title}</span>
                <span {...stylex.props(styles.rowVal)}>{item.meta}</span>
              </span>
              <span {...stylex.props(styles.badge, styles[tone])}>
                <span aria-hidden="true" {...stylex.props(styles.badgeDot)} />
                {item.value ?? WORD[tone]}
              </span>
              {item.action ? <span {...stylex.props(styles.sr)}>{item.action}</span> : null}
              <HugeiconsIcon icon={ArrowRight01Icon} size={17} strokeWidth={1.6} aria-hidden="true" {...stylex.props(styles.chev)} />
            </>
          )
          return (
            <li key={item.id}>
              {item.action ? (
                <button type="button" title={item.action} onClick={() => onItemAction?.(item.id)} {...stylex.props(styles.row, styles.rowBtn)}>
                  {body}
                </button>
              ) : (
                <div {...stylex.props(styles.row)}>{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  panel: {
    minWidth: 0,
    boxSizing: "border-box",
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 28, [PHONE]: 22 },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E1E2E4",
    padding: { default: 22, [PHONE]: 18 },
    color: "#151515",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 16 },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: { default: 22, [PHONE]: 20 }, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.15 },
  titleRest: { color: "#9A9DA2" },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5F6267" },
  viewAll: {
    flexShrink: 0,
    minHeight: 40,
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#F3F3F4", ":hover": "#E8E9EA" },
    color: "#151515",
    font: "inherit",
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
  },
  rows: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 6 },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    minHeight: 60,
    boxSizing: "border-box",
    paddingBlock: 8,
    paddingLeft: 16,
    paddingRight: 12,
    borderRadius: 20,
    backgroundColor: { default: "#F3F3F4", ":hover": "#E8E9EA" },
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  rowBtn: {
    width: "100%",
    margin: 0,
    borderWidth: 0,
    color: "inherit",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.99)" },
  },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
  rowMain: { display: "grid", gap: 2, flexGrow: 1, minWidth: 0 },
  rowLabel: { fontSize: 14, fontWeight: 600 },
  rowVal: { fontSize: 13, color: "#5F6267", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    flexShrink: 0,
    maxWidth: "40%",
    paddingBlock: 4,
    paddingInline: 10,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    fontVariantNumeric: "tabular-nums",
  },
  badgeDot: { width: 6, height: 6, flexShrink: 0, borderRadius: 999, backgroundColor: "currentColor" },
  positive: { backgroundColor: "#E1F2E5", color: "#2E8A47" },
  warning: { backgroundColor: "#FCEFD9", color: "#B66F0A" },
  critical: { backgroundColor: "#FBE3DE", color: "#D3402A" },
  neutral: { backgroundColor: "#FFFFFF", color: "#5F6267" },
  chev: { flexShrink: 0, color: "#151515" },
})
