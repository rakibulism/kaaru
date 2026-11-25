"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

type Tone = NonNullable<ListItem["tone"]>
const ICON = { critical: Alert02Icon, warning: Alert02Icon, positive: Tick02Icon, neutral: InformationCircleIcon }
const SR: Record<Tone, string> = { critical: "Urgent", warning: "Warning", positive: "Done", neutral: "Notice" }

/**
 * Alerts on a paper card: each row leads with a round icon badge (solid coral when urgent),
 * a medium title, a muted detail line, and its figure on the right.
 */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.headText)}>
          <h2 {...stylex.props(s.title)}>{title}</h2>
          <p {...stylex.props(s.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(s.btn)}>
            {action}
          </button>
        ) : null}
      </header>
      <ul {...stylex.props(s.list)}>
        {items.map((it) => {
          const tone = it.tone ?? "neutral"
          return (
            <li key={it.id} {...stylex.props(s.row)}>
              <span {...stylex.props(s.icon, s[tone])}>
                <HugeiconsIcon icon={ICON[tone]} size={17} strokeWidth={1.5} aria-hidden />
                <span {...stylex.props(s.sr)}>{SR[tone]}</span>
              </span>
              <div {...stylex.props(s.text)}>
                <p {...stylex.props(s.itemTitle)}>{it.title}</p>
                <p {...stylex.props(s.detail)}>{it.meta}</p>
                {it.action ? (
                  <div {...stylex.props(s.foot)}>
                    <button type="button" onClick={() => onItemAction?.(it.id)} {...stylex.props(s.btn)}>
                      {it.action}
                    </button>
                  </div>
                ) : null}
              </div>
              {it.value ? <span {...stylex.props(s.value)}>{it.value}</span> : null}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 20,
    borderRadius: 22,
    backgroundColor: "#F9FAFA",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E8EDED",
    color: "#0E1515",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  headText: { display: "grid", gap: 4, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#556265" },
  btn: {
    flexShrink: 0,
    height: 32,
    paddingInline: 14,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#DCE3E3",
    borderRadius: 999,
    backgroundColor: { default: "#F9FAFA", ":hover": "#EEF2F2" },
    color: "#0E1515",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "160ms",
    outlineColor: "#006889",
  },
  list: { display: "grid", margin: 0, padding: 0, listStyle: "none" },
  row: {
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    paddingBlock: 14,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "#E8EDED",
  },
  icon: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: 40,
    height: 40,
    flexShrink: 0,
    borderRadius: 999,
    backgroundColor: "#F9FAFA",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E8EDED",
    color: "#0E1515",
  },
  critical: { backgroundColor: "#F04452", borderColor: "#F04452", color: "#FFFFFF" },
  warning: { color: "#B05F00" },
  positive: { color: "#2F6B3E" },
  neutral: {},
  text: { display: "grid", gap: 4, flexGrow: 1, minWidth: 0 },
  itemTitle: { margin: 0, fontSize: 15, fontWeight: 500 },
  detail: { margin: 0, fontSize: 13, color: "#556265" },
  foot: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, marginTop: 4 },
  value: { flexShrink: 0, paddingTop: 2, fontSize: 15, fontWeight: 500, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
