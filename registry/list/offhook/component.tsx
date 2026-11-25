"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, ArrowRight01Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

const ICON = { critical: Alert02Icon, warning: Alert02Icon, positive: Tick02Icon, neutral: InformationCircleIcon }

/**
 * Each item is its own white tile in the warm tray: a round icon (solid off-hook red when it is
 * critical), a bold title, the detail line under it, and the figure on the right.
 */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.link)}>
            {action}
            <span aria-hidden {...stylex.props(styles.linkArrow)}>
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.6} />
            </span>
          </button>
        ) : null}
      </header>
      <ul {...stylex.props(styles.list)}>
        {items.map((it: ListItem) => {
          const tone = it.tone ?? "neutral"
          return (
            <li key={it.id} {...stylex.props(styles.row)}>
              <span {...stylex.props(styles.icon, styles[tone])}>
                <HugeiconsIcon icon={ICON[tone]} size={17} strokeWidth={1.6} aria-hidden />
              </span>
              <div {...stylex.props(styles.body)}>
                <p {...stylex.props(styles.itemTitle)}>
                  {tone === "critical" ? <span {...stylex.props(styles.sr)}>Urgent: </span> : null}
                  {it.title}
                </p>
                <p {...stylex.props(styles.meta)}>{it.meta}</p>
                {it.action ? (
                  <button type="button" onClick={() => onItemAction?.(it.id)} {...stylex.props(styles.btn)}>
                    {it.action}
                  </button>
                ) : null}
              </div>
              {it.value ? (
                <span {...stylex.props(styles.value, tone === "critical" && styles.valueBad, tone === "positive" && styles.valueGood)}>{it.value}</span>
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
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#F8F7F3",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    borderRadius: { default: 28, [PHONE]: 24 },
    color: "#141312",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 3, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 19, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.2 },
  lede: { margin: 0, fontSize: 13, color: "#5F5D57" },
  link: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 36,
    paddingInlineStart: 14,
    paddingInlineEnd: 4,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#EDECE7" },
    color: "#141312",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    flexShrink: 0,
    outlineColor: "#141312",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  linkArrow: { display: "inline-grid", placeItems: "center", width: 28, height: 28, borderRadius: 999, backgroundColor: "#EDECE7" },
  list: { display: "grid", gap: 8, margin: 0, padding: 0, listStyle: "none" },
  row: { display: "flex", alignItems: "flex-start", gap: 12, padding: 14, borderRadius: 18, backgroundColor: "#FFFFFF", minWidth: 0 },
  icon: { display: "inline-grid", placeItems: "center", width: 36, height: 36, flexShrink: 0, borderRadius: 999, backgroundColor: "#EDECE7", color: "#141312" },
  critical: { backgroundColor: "#E1382D", color: "#FFFFFF" },
  warning: { backgroundColor: "#EDECE7", color: "#141312" },
  positive: { backgroundColor: "#E1EDDF", color: "#2F6B3A" },
  neutral: { backgroundColor: "#EDECE7", color: "#5F5D57" },
  body: { display: "grid", gap: 4, justifyItems: "start", minWidth: 0, flexGrow: 1 },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: { default: 34, [PHONE]: 44 },
    marginTop: 6,
    paddingInline: 14,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#141312", ":hover": "#2E2C29" },
    color: "#FFFFFF",
    font: "inherit",
    fontSize: { default: 13, [PHONE]: 14 },
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#141312",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  itemTitle: { margin: 0, fontSize: 14, fontWeight: 600 },
  meta: { margin: 0, fontSize: 13, color: "#5F5D57" },
  value: { flexShrink: 0, paddingTop: 8, fontSize: 14, fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  valueBad: { color: "#C2321E" },
  valueGood: { color: "#2F6B3A" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" },
})
