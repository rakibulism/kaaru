"use client"

import * as stylex from "@stylexjs/stylex"

import type { ListItem, ListProps } from "../_contract"

const toneLabel: Record<NonNullable<ListItem["tone"]>, string> = {
  positive: "Done",
  warning: "Watch",
  critical: "Urgent",
  neutral: "Open",
}

export function List({ title, subtitle, items, action, onAction }: ListProps) {
  return (
    <section {...stylex.props(styles.root)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
            {action}
          </button>
        ) : null}
      </header>
      <ul {...stylex.props(styles.list)}>
        {items.map((item) => {
          const tone = item.tone ?? "neutral"
          return (
            <li key={item.id} {...stylex.props(styles.item)}>
              <div {...stylex.props(styles.text)}>
                <p {...stylex.props(styles.itemTitle)}>{item.title}</p>
                <p {...stylex.props(styles.meta)}>
                  <span {...stylex.props(styles.tone, tones[tone])}>{toneLabel[tone]}</span>
                  <span aria-hidden>·</span>
                  <span>{item.meta}</span>
                </p>
              </div>
              {item.value ? <span {...stylex.props(styles.value)}>{item.value}</span> : null}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#e7e3dc",
    borderRadius: 10,
    color: "#1b1a18",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, padding: "14px 16px 10px" },
  titles: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0 },
  title: { margin: 0, fontSize: 13, fontWeight: 600 },
  subtitle: { margin: 0, fontSize: 12, color: "#8a857d" },
  action: {
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    font: "inherit",
    cursor: "pointer",
    fontSize: 12,
    color: "#1b1a18",
    textDecoration: { default: "none", ":hover": "underline" },
    textUnderlineOffset: 3,
    whiteSpace: "nowrap",
  },
  list: { listStyle: "none", margin: 0, padding: 0 },
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingBlock: 10,
    paddingInline: 16,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#f0ede7",
  },
  text: { display: "flex", flexDirection: "column", gap: 3, minWidth: 0 },
  itemTitle: { margin: 0, fontSize: 13, lineHeight: 1.35 },
  meta: { margin: 0, display: "flex", flexWrap: "wrap", gap: 6, fontSize: 11, color: "#8a857d" },
  tone: { fontWeight: 600 },
  value: { fontSize: 13, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", flexShrink: 0 },
})

const tones = stylex.create({
  positive: { color: "#1f7a4d" },
  warning: { color: "#9a5b00" },
  critical: { color: "#b8382c" },
  neutral: { color: "#5d5952" },
})
