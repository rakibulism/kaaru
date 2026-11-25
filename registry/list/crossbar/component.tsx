"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, CheckmarkCircle02Icon, InformationCircleIcon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const PHONE = "@media (max-width: 720px)"

const iconFor = (tone: ListItem["tone"]) =>
  tone === "critical" || tone === "warning" ? Alert02Icon : tone === "positive" ? CheckmarkCircle02Icon : InformationCircleIcon

/** Gray rounded tiles in a white panel. Trouble gets an orange icon circle; each tile can be dismissed. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  const [dismissed, setDismissed] = useState<string[]>([])
  const shown = items.filter((i) => !dismissed.includes(i.id))
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        <div {...stylex.props(styles.headActions)}>
          {dismissed.length ? (
            <button type="button" onClick={() => setDismissed([])} {...stylex.props(styles.btn, styles.ghost)}>
              Show dismissed
            </button>
          ) : null}
          {action ? (
            <button type="button" onClick={onAction} {...stylex.props(styles.btn, styles.outline)}>
              {action}
            </button>
          ) : null}
        </div>
      </header>
      <ul {...stylex.props(styles.list)}>
        {shown.map((item) => {
          const hot = item.tone === "critical" || item.tone === "warning"
          return (
            <li key={item.id} {...stylex.props(styles.item)}>
              <span {...stylex.props(styles.icon, hot && styles.iconHot, item.tone === "positive" && styles.iconOk)}>
                <HugeiconsIcon icon={iconFor(item.tone)} size={18} strokeWidth={1.6} aria-hidden />
              </span>
              <div {...stylex.props(styles.body)}>
                <div {...stylex.props(styles.top)}>
                  <h3 {...stylex.props(styles.itemTitle)}>{item.title}</h3>
                  {item.value ? <span {...stylex.props(styles.value, item.tone === "critical" && styles.valueHot)}>{item.value}</span> : null}
                </div>
                <p {...stylex.props(styles.text)}>{item.meta}</p>
                <div {...stylex.props(styles.actions)}>
                  {item.action ? (
                    <button type="button" onClick={() => onItemAction?.(item.id)} {...stylex.props(styles.btn, styles.solid)}>
                      {item.action}
                    </button>
                  ) : null}
                  <button type="button" onClick={() => setDismissed((d) => [...d, item.id])} {...stylex.props(styles.btn, styles.light)}>
                    Dismiss
                  </button>
                </div>
              </div>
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
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    padding: 24,
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 32, [PHONE]: 24 },
    color: "#161616",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  titles: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 18, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#545454" },
  headActions: { display: "flex", gap: 6, flexWrap: "wrap" },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 },
  item: { display: "grid", gridTemplateColumns: "36px minmax(0, 1fr)", gap: 12, padding: 16, borderRadius: 24, backgroundColor: "#F6F6F6" },
  icon: { display: "inline-grid", placeItems: "center", width: 36, height: 36, borderRadius: 999, backgroundColor: "#FFFFFF", color: "#161616" },
  iconHot: { backgroundColor: "#FF5401", color: "#161616" },
  iconOk: { backgroundColor: "#161616", color: "#FFFFFF" },
  body: { display: "grid", gap: 4, minWidth: 0 },
  top: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 },
  itemTitle: { margin: 0, fontSize: 15, fontWeight: 500, minWidth: 0 },
  value: { fontSize: 14, fontWeight: 500, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" },
  valueHot: { paddingInline: 8, borderRadius: 999, backgroundColor: "#FF5401" },
  text: { margin: 0, fontSize: 13, color: "#545454" },
  actions: { display: "flex", gap: 6, marginTop: 4 },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    height: 34,
    paddingInline: 14,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#161616",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
  },
  solid: { backgroundColor: { default: "#161616", ":hover": "#2E2E2E" }, color: "#FFFFFF" },
  light: { backgroundColor: { default: "#FFFFFF", ":hover": "#EFEFEF" }, color: "#161616" },
  outline: { backgroundColor: { default: "#F6F6F6", ":hover": "#ECECEC" }, color: "#161616" },
  ghost: { backgroundColor: { default: "transparent", ":hover": "#F6F6F6" }, color: "#161616" },
})
