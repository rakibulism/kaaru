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
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.list)}>
        {items.map((item) => {
          const tone = item.tone ?? "neutral"
          return (
            <li key={item.id} {...stylex.props(styles.item)}>
              <span aria-hidden {...stylex.props(styles.bar, bars[tone])} />
              <div {...stylex.props(styles.text)}>
                <p {...stylex.props(styles.itemTitle)}>{item.title}</p>
                <p {...stylex.props(styles.meta)}>
                  <span {...stylex.props(tones[tone])}>{toneLabel[tone]}</span> · {item.meta}
                </p>
              </div>
              {item.value ? <span {...stylex.props(styles.value)}>{item.value}</span> : null}
            </li>
          )
        })}
      </ul>
      {action ? (
        <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
            {action}
          </button>
      ) : null}
    </section>
  )
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    minWidth: 0,
    padding: 24,
    backgroundColor: "#17181b",
    borderRadius: 18,
    color: "#ececee",
    fontFamily: "inherit",
  },
  head: { display: "flex", flexDirection: "column", gap: 4 },
  title: { margin: 0, fontSize: 20, fontWeight: 300, letterSpacing: "-0.01em" },
  subtitle: { margin: 0, fontSize: 13, color: "#8d9098" },
  list: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 4 },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    padding: "12px 14px",
    borderRadius: 12,
    backgroundColor: { default: "transparent", ":hover": "#1c1e24" },
  },
  bar: { alignSelf: "stretch", width: 2, borderRadius: 2, flexShrink: 0 },
  text: { display: "flex", flexDirection: "column", gap: 4, minWidth: 0, flex: 1 },
  itemTitle: { margin: 0, fontSize: 15, lineHeight: 1.35 },
  meta: { margin: 0, fontSize: 12, color: "#8d9098" },
  value: { fontSize: 15, fontWeight: 300, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", flexShrink: 0 },
  action: {
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    font: "inherit",
    cursor: "pointer",
    alignSelf: "flex-start",
    paddingInline: 14,
    fontSize: 14,
    color: "#9db4ff",
    textDecoration: { default: "none", ":hover": "underline" },
    textUnderlineOffset: 4,
  },
})

const bars = stylex.create({
  positive: { backgroundColor: "#7fd3a6" },
  warning: { backgroundColor: "#f2c46d" },
  critical: { backgroundColor: "#ff8f84" },
  neutral: { backgroundColor: "#4a4d55" },
})

const tones = stylex.create({
  positive: { color: "#7fd3a6" },
  warning: { color: "#f2c46d" },
  critical: { color: "#ff8f84" },
  neutral: { color: "#a9acb4" },
})
