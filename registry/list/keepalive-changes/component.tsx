"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

type Tone = NonNullable<ListItem["tone"]>

/** A timeline on a white card: a rail with one node per item, its tone in the node's fill. */
export function List({ title, subtitle, items, action, onAction }: ListProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.textHead)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
            {action}
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.6} aria-hidden />
          </button>
        ) : null}
      </header>
      <ol {...stylex.props(styles.list)}>
        {items.map((it) => (
          <li key={it.id} {...stylex.props(styles.row)}>
            <span aria-hidden {...stylex.props(styles.node, NODE[it.tone ?? "neutral"])} />
            <p {...stylex.props(styles.text)}>
              <strong {...stylex.props(styles.who)}>{it.title}</strong>
              <span {...stylex.props(styles.meta)}>{it.meta}</span>
            </p>
            {it.value ? <span {...stylex.props(styles.value)}>{it.value}</span> : null}
          </li>
        ))}
      </ol>
    </section>
  )
}

const styles = stylex.create({
  card: { boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 18, minWidth: 0, padding: { default: 22, "@media (max-width: 480px)": 18 }, backgroundColor: "#FFFFFF", borderRadius: 28, color: "#111111", fontFamily: "inherit" },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  textHead: { display: "grid", gap: 3, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#696969" },
  action: {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    height: 36,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: "#E3E3E0", ":hover": "#A3A3A0" },
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#111111",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
  },
  list: {
    position: "relative",
    display: "grid",
    margin: 0,
    marginLeft: 5,
    padding: 0,
    paddingLeft: 22,
    listStyle: "none",
    borderLeftWidth: 2,
    borderLeftStyle: "solid",
    borderLeftColor: "#E3E3E0",
  },
  row: { position: "relative", display: "flex", alignItems: "baseline", gap: 12, paddingBlock: 9 },
  node: {
    boxSizing: "border-box",
    position: "absolute",
    left: -29,
    top: 14,
    width: 12,
    height: 12,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#A3A3A0",
  },
  positive: { backgroundColor: "#DCFF44", borderColor: "#111111" },
  warning: { backgroundColor: "#FDD63E", borderColor: "#111111" },
  critical: { backgroundColor: "#E9675A", borderColor: "#111111" },
  neutral: {},
  text: { display: "grid", gap: 2, flexGrow: 1, minWidth: 0, margin: 0, fontSize: 14, lineHeight: 1.4 },
  who: { color: "#111111", fontWeight: 600 },
  meta: { fontSize: 13, color: "#696969" },
  value: { flexShrink: 0, fontSize: 12, fontWeight: 600, color: "#111111", fontVariantNumeric: "tabular-nums" },
})

const NODE: Record<Tone, stylex.StyleXStyles> = {
  positive: styles.positive,
  warning: styles.warning,
  critical: styles.critical,
  neutral: styles.neutral,
}
