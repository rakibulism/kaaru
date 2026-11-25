"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

type Tone = NonNullable<ListItem["tone"]>
const ICON = { critical: Alert02Icon, warning: Alert02Icon, positive: Tick02Icon, neutral: InformationCircleIcon }

/** "Needs attention" card: round tone icons, bold titles with gray detail, an ink count tag. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  const i = title.indexOf(" ")
  const head = i < 0 ? title : title.slice(0, i)
  const rest = i < 0 ? "" : title.slice(i)
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 {...stylex.props(styles.title)}>
            {head}
            {rest ? <span {...stylex.props(styles.rest)}>{rest}</span> : null}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        <div {...stylex.props(styles.trailing)}>
          {items.length ? <span {...stylex.props(styles.count)}>{items.length}</span> : null}
          {action ? (
            <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
              {action}
            </button>
          ) : null}
        </div>
      </header>
      <ul {...stylex.props(styles.list)}>
        {items.map((it) => {
          const tone: Tone = it.tone ?? "neutral"
          return (
            <li key={it.id} {...stylex.props(styles.row)}>
              <span aria-hidden {...stylex.props(styles.icon, styles[tone])}>
                <HugeiconsIcon icon={ICON[tone]} size={18} strokeWidth={1.6} />
              </span>
              <div {...stylex.props(styles.text)}>
                <p {...stylex.props(styles.itemTitle)}>{it.title}</p>
                <p {...stylex.props(styles.detail)}>{it.meta}</p>
                {it.action ? (
                  <div {...stylex.props(styles.actions)}>
                    <button
                      type="button"
                      onClick={() => onItemAction?.(it.id)}
                      {...stylex.props(styles.rowBtn, tone === "critical" ? styles.rowBtnInk : styles.rowBtnOutline)}
                    >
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
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 24,
    borderRadius: 28,
    backgroundColor: "#FAFAFA",
    color: "#111214",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 },
  titles: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 20, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em", textWrap: "balance" },
  rest: { color: "#5D5F66", fontWeight: 500 },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5D5F66" },
  trailing: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0 },
  count: {
    display: "inline-flex",
    alignItems: "center",
    height: 22,
    paddingInline: 9,
    borderRadius: 999,
    backgroundColor: "#111214",
    color: "#FFFFFF",
    fontSize: 11.5,
    fontWeight: 700,
    fontVariantNumeric: "tabular-nums",
  },
  action: {
    height: 32,
    paddingInline: 14,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#DCDDE0",
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#F0F0F1" },
    color: "#111214",
    font: "inherit",
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#111214",
    outlineOffset: 2,
  },
  list: { display: "grid", margin: 0, marginInline: -8, padding: 0, listStyle: "none" },
  row: {
    display: "grid",
    gridTemplateColumns: "40px minmax(0, 1fr) auto",
    alignItems: "start",
    gap: 12,
    paddingBlock: 14,
    paddingInline: 8,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: { default: "#EAEBED", ":first-child": "transparent" },
  },
  icon: { boxSizing: "border-box", display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: "50%", color: "#111214" },
  critical: { backgroundColor: "#FA9687" },
  warning: { backgroundColor: "#F5A524" },
  positive: { backgroundColor: "#2CD74B" },
  neutral: { borderWidth: 1, borderStyle: "solid", borderColor: "#DCDDE0" },
  text: { display: "grid", gap: 4, minWidth: 0 },
  itemTitle: { margin: 0, fontSize: 15, fontWeight: 700, lineHeight: 1.3, letterSpacing: "-0.005em" },
  detail: { margin: 0, fontSize: 13.5, lineHeight: 1.4, color: "#5D5F66" },
  actions: { display: "flex", alignItems: "center", gap: 6, marginTop: 6 },
  rowBtn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: { default: 32, "@media (max-width: 860px)": 44 },
    paddingInline: 14,
    borderWidth: 0,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: "0.005em",
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#111214",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "120ms",
    transform: { default: null, ":active": "scale(0.97)" },
  },
  rowBtnInk: { backgroundColor: { default: "#111214", ":hover": "#2A2C31" }, color: "#FFFFFF" },
  rowBtnOutline: { borderWidth: 1, borderColor: "#DCDDE0", backgroundColor: { default: "transparent", ":hover": "#F0F0F1" }, color: "#111214" },
  value: { paddingTop: 1, fontSize: 15, fontWeight: 700, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
})
