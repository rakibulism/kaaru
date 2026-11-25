"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

type Tone = NonNullable<ListItem["tone"]>
const FIRST = 3
const ICON = { critical: Alert02Icon, warning: Alert02Icon, positive: Tick02Icon, neutral: InformationCircleIcon }
const WORD: Record<Tone, string> = { critical: "Urgent", warning: "Warning", positive: "Done", neutral: "Notice" }

/** White alert tiles in the tray, a black count pill in the corner; urgent rows get a red-orange icon well. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  const [all, setAll] = useState(false)
  const shown = all ? items : items.slice(0, FIRST)
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {items.length ? (
          <span aria-hidden {...stylex.props(styles.count)}>
            {items.length}
          </span>
        ) : null}
      </header>
      <ul {...stylex.props(styles.list)}>
        {shown.map((it) => {
          const tone: Tone = it.tone ?? "neutral"
          return (
            <li key={it.id} {...stylex.props(styles.row)}>
              <span {...stylex.props(styles.icon, tone === "critical" && styles.iconHigh, tone === "positive" && styles.iconGood)}>
                <HugeiconsIcon icon={ICON[tone]} size={18} strokeWidth={1.6} aria-hidden />
                <span {...stylex.props(styles.sr)}>{WORD[tone]}</span>
              </span>
              <div {...stylex.props(styles.body)}>
                <p {...stylex.props(styles.itemTitle)}>{it.title}</p>
                <p {...stylex.props(styles.detail)}>{it.meta}</p>
                {it.action ? (
                  <div {...stylex.props(styles.act)}>
                    <button type="button" onClick={() => onItemAction?.(it.id)} {...stylex.props(styles.btn, styles.outline)}>
                      {it.action}
                    </button>
                  </div>
                ) : null}
              </div>
              {it.value ? <span {...stylex.props(styles.value)}>{it.value}</span> : null}
            </li>
          )
        })}
      </ul>
      {items.length > FIRST || action ? (
        <div {...stylex.props(styles.foot)}>
          {items.length > FIRST ? (
            <button type="button" onClick={() => setAll((v) => !v)} {...stylex.props(styles.btn, styles.ghost)}>
              {all ? "Show fewer" : `Show ${items.length - FIRST} more`}
            </button>
          ) : null}
          {action ? (
            <button type="button" onClick={onAction} {...stylex.props(styles.btn, styles.outline)}>
              {action}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    minWidth: 0,
    padding: 22,
    backgroundColor: "#F9FAFC",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    borderRadius: 28,
    color: "#0B0D0E",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 },
  text: { display: "grid", gap: 2, minWidth: 0 },
  title: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#5F646C" },
  count: {
    display: "inline-grid",
    placeItems: "center",
    minWidth: 32,
    height: 32,
    paddingInline: 10,
    flexShrink: 0,
    borderRadius: 999,
    backgroundColor: "#0B0D0E",
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: 500,
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 },
  row: { display: "flex", alignItems: "flex-start", gap: 12, padding: 14, borderRadius: 20, backgroundColor: "#FFFFFF", minWidth: 0 },
  icon: {
    display: "inline-grid",
    placeItems: "center",
    width: 40,
    height: 40,
    flexShrink: 0,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E3E6EB",
    color: "#0B0D0E",
  },
  iconHigh: { backgroundColor: "#F04820", borderColor: "#F04820", color: "#FFFFFF" },
  iconGood: { backgroundColor: "#C3FF00", borderColor: "#C3FF00", color: "#0B0D0E" },
  body: { display: "grid", gap: 2, flexGrow: 1, minWidth: 0 },
  itemTitle: { margin: 0, fontSize: 14, fontWeight: 500 },
  detail: { margin: 0, fontSize: 13, color: "#5F646C" },
  act: { marginTop: 6 },
  value: { flexShrink: 0, alignSelf: "center", fontSize: 18, fontWeight: 300, letterSpacing: "-0.01em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  foot: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap", marginTop: -6 },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    height: 32,
    paddingInline: 14,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    color: "#0B0D0E",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  ghost: { backgroundColor: { default: "transparent", ":hover": "#EEF0F4" } },
  outline: { borderColor: "#E3E6EB", backgroundColor: { default: "#FFFFFF", ":hover": "#EEF0F4" } },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
