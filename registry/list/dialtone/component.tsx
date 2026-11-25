"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const WORD: Record<NonNullable<ListItem["tone"]>, string> = {
  critical: "Urgent",
  warning: "Check",
  neutral: "Open",
  positive: "Done",
}

/** Items that need a decision: a status chip in its own column, then the title and a light two-line detail. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(styles.card)} aria-label={title}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" aria-label={action} title={action} onClick={onAction} {...stylex.props(styles.round)}>
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>
        ) : null}
      </header>
      <ul {...stylex.props(styles.list)}>
        {items.map((item) => {
          const tone = item.tone ?? "neutral"
          return (
            <li key={item.id} {...stylex.props(styles.item)}>
              <span {...stylex.props(styles.chip, styles[tone])}>{item.value ?? WORD[tone]}</span>
              <div {...stylex.props(styles.body)}>
                <p {...stylex.props(styles.itemTitle)}>{item.title}</p>
                <p {...stylex.props(styles.detail)} title={item.meta}>
                  {item.meta}
                </p>
              </div>
              {item.action ? (
                <button type="button" onClick={() => onItemAction?.(item.id)} {...stylex.props(styles.action)}>
                  {item.action}
                </button>
              ) : null}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 24,
    padding: 20,
    display: "grid",
    gap: 16,
    alignContent: "start",
    minWidth: 0,
    color: "#16191d",
    fontFamily: "inherit",
  },
  head: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 },
  titles: { display: "grid", gap: 2, paddingTop: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 17, fontWeight: 400, color: "#0f1114" },
  subtitle: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5d6168" },
  round: {
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    width: 40,
    height: 40,
    padding: 0,
    borderRadius: "50%",
    borderWidth: 0,
    backgroundColor: { default: "#eef0f1", ":hover": "#e4e6e8" },
    color: "#0f1114",
    cursor: "pointer",
    outlineColor: "#0f1114",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.96)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid" },
  item: {
    display: "grid",
    gridTemplateColumns: "88px minmax(0, 1fr)",
    gap: 12,
    paddingBlock: 12,
    borderBottomWidth: { default: 1, ":last-child": 0 },
    borderBottomStyle: "solid",
    borderBottomColor: "#e4e6e8",
  },
  chip: {
    justifySelf: "start",
    alignSelf: "start",
    maxWidth: "100%",
    boxSizing: "border-box",
    marginTop: 1,
    paddingBlock: 3,
    paddingInline: 9,
    borderRadius: 999,
    fontSize: 12,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  critical: { backgroundColor: "#e5482c", color: "#ffffff" },
  warning: { backgroundColor: "#eef0f1", color: "#8a5a00" },
  neutral: { backgroundColor: "#eef0f1", color: "#5d6168" },
  positive: { backgroundColor: "rgba(60,207,85,.18)", color: "#16772b" },
  body: { display: "grid", gap: 3, minWidth: 0 },
  itemTitle: { margin: 0, fontSize: 14, color: "#0f1114" },
  detail: {
    margin: 0,
    fontSize: 13,
    fontWeight: 300,
    lineHeight: 1.4,
    color: "#5d6168",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  },
  action: {
    gridColumn: 2,
    justifySelf: "start",
    marginTop: 4,
    height: 30,
    paddingInline: 12,
    borderRadius: 999,
    borderWidth: 0,
    font: "inherit",
    fontSize: 13,
    whiteSpace: "nowrap",
    cursor: "pointer",
    color: "#0f1114",
    backgroundColor: { default: "#eef0f1", ":hover": "#e4e6e8" },
    outlineColor: "#0f1114",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.96)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
  },
})
