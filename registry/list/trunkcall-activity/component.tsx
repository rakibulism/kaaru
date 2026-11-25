"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, Clock01Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListProps } from "../_contract"

const ICON = { critical: Alert02Icon, warning: Clock01Icon, positive: Tick02Icon, neutral: InformationCircleIcon }

/** A ledger: round cream icon, title over a muted detail line, the amount on the right. Rows tint on hover. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.list)}>
        {items.map((it) => {
          const tone = it.tone ?? "neutral"
          return (
            <li key={it.id} {...stylex.props(styles.row)}>
              <span {...stylex.props(styles.icon, styles[tone])}>
                <HugeiconsIcon icon={ICON[tone]} size={17} strokeWidth={1.6} aria-hidden />
              </span>
              <span {...stylex.props(styles.text)}>
                <span {...stylex.props(styles.itemTitle)}>{it.title}</span>
                <span {...stylex.props(styles.detail)}>{it.meta}</span>
                {it.action ? (
                  <button type="button" onClick={() => onItemAction?.(it.id)} {...stylex.props(styles.rowAction)}>
                    {it.action}
                  </button>
                ) : null}
              </span>
              {it.value ? <span {...stylex.props(styles.amount, tone === "positive" && styles.incoming)}>{it.value}</span> : <span />}
            </li>
          )
        })}
      </ul>
      {action ? (
        <button type="button" onClick={onAction} {...stylex.props(styles.ghost)}>
          {action}
        </button>
      ) : null}
    </section>
  )
}

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 20,
    backgroundColor: "#E7EBDE",
    borderRadius: 24,
    color: "#1E2812",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 15, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#545E47" },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid" },
  row: {
    display: "grid",
    gridTemplateColumns: "32px minmax(0, 1fr) auto",
    alignItems: "start",
    gap: 12,
    paddingBlock: 9,
    paddingInline: 10,
    marginInline: -10,
    borderRadius: 16,
    backgroundColor: { default: "transparent", ":hover": "rgba(120,128,100,0.10)" },
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  icon: { display: "inline-grid", placeItems: "center", width: 32, height: 32, borderRadius: 999, backgroundColor: "#F7F4EA", color: "#1E2812" },
  critical: { color: "#94420F" },
  warning: { color: "#BA6519" },
  positive: { color: "#3B6B1E" },
  neutral: { color: "#1E2812" },
  text: { display: "grid", gap: 1, minWidth: 0 },
  itemTitle: { fontSize: 14, fontWeight: 500 },
  detail: { fontSize: 13, color: "#545E47" },
  // A quiet ledger link: its text lines up with the detail line above.
  rowAction: {
    justifySelf: "start",
    height: 28,
    marginTop: 4,
    marginLeft: -10,
    paddingInline: 10,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "rgba(120,128,100,0.10)", ":hover": "rgba(120,128,100,0.20)" },
    color: "#1E2812",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#1E2812",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  amount: { fontSize: 14, fontWeight: 500, fontVariantNumeric: "tabular-nums", paddingTop: 6, whiteSpace: "nowrap", color: "#1E2812" },
  incoming: { color: "#3B6B1E" },
  ghost: {
    alignSelf: "flex-start",
    height: 34,
    paddingInline: 14,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "rgba(120,128,100,0.10)" },
    color: "#1E2812",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    outlineColor: "#1E2812",
    outlineOffset: 2,
  },
})
