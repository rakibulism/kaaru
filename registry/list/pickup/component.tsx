"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, CheckmarkCircle02Icon, Clock01Icon, InformationCircleIcon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const PHONE = "@media (max-width: 599px)"

const ICON = { critical: Alert02Icon, warning: Clock01Icon, positive: CheckmarkCircle02Icon, neutral: InformationCircleIcon } as const

/** Tiled to-do rows in a frosted glass card: a round tone icon, the item and its meta, the value on the right. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.btn)}>
            {action}
          </button>
        ) : null}
      </header>
      <ul {...stylex.props(styles.list)}>
        {items.map((it: ListItem) => {
          const tone = it.tone ?? "neutral"
          return (
            <li key={it.id} {...stylex.props(styles.row, !!it.action && styles.rowWithAction)}>
              <span aria-hidden {...stylex.props(styles.icon, tone === "critical" && styles.iconHot, tone === "positive" && styles.iconOk)}>
                <HugeiconsIcon icon={ICON[tone]} size={18} strokeWidth={1.6} />
              </span>
              <div {...stylex.props(styles.body)}>
                <p {...stylex.props(styles.name)}>{it.title}</p>
                <p {...stylex.props(styles.meta)}>{it.meta}</p>
              </div>
              {it.value ? <span {...stylex.props(styles.value, tone === "critical" && styles.valueHot)}>{it.value}</span> : <span />}
              {it.action ? (
                <button type="button" onClick={() => onItemAction?.(it.id)} {...stylex.props(styles.rowAction)}>
                  {it.action}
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
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 22,
    borderRadius: 20,
    backgroundColor: "#F2EEE7",
    backgroundImage:
      "radial-gradient(120% 60% at 0% 0%, rgba(255,255,255,.45) 0%, rgba(255,255,255,0) 60%), linear-gradient(140deg, rgba(255,255,255,.58) 0%, rgba(255,255,255,.38) 100%)",
    backdropFilter: "blur(22px) saturate(1.7)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.9)",
    color: "#1F201D",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  text: { display: "grid", gap: 4, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#585652" },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    height: 32,
    paddingInline: 12,
    borderWidth: 0,
    borderRadius: 12,
    backgroundColor: { default: "rgba(255,255,255,.38)", ":hover": "rgba(255,255,255,.62)" },
    color: "#1F201D",
    font: "inherit",
    fontSize: 13,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#CC4808",
    outlineOffset: 2,
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 },
  row: {
    display: "grid",
    gridTemplateColumns: { default: "40px minmax(0, 1fr) auto", [PHONE]: "36px minmax(0, 1fr) auto" },
    alignItems: "center",
    gap: { default: 12, [PHONE]: 10 },
    padding: 10,
    paddingLeft: 12,
    borderRadius: 12,
    backgroundColor: "rgba(31,32,29,.03)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(31,32,29,.05)",
  },
  rowWithAction: {
    gridTemplateColumns: { default: "40px minmax(0, 1fr) auto auto", [PHONE]: "36px minmax(0, 1fr) auto" },
  },
  // The navy solid button the source used for "Call back".
  rowAction: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    // Phones: the button drops under the text so the title keeps its width.
    gridColumn: { default: "auto", [PHONE]: "2 / -1" },
    justifySelf: { default: "auto", [PHONE]: "start" },
    height: 40,
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 12,
    backgroundColor: { default: "#0E2440", ":hover": "#14304F" },
    color: "#FFFFFF",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#CC4808",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "120ms",
    transform: { default: null, ":active": "scale(.98)" },
  },
  icon: {
    display: "grid",
    placeItems: "center",
    width: { default: 40, [PHONE]: 36 },
    height: { default: 40, [PHONE]: 36 },
    borderRadius: 999,
    backgroundColor: "#EAEAE7",
    color: "#3D3D3A",
  },
  iconHot: { backgroundColor: "#FF6A13", color: "#1F201D" },
  iconOk: { backgroundColor: "#0E2440", color: "#FFFFFF" },
  body: { display: "grid", gap: 3, minWidth: 0 },
  name: { margin: 0, fontSize: 15, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  meta: { margin: 0, fontSize: 12, color: "#585652", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  value: { fontSize: 15, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", paddingRight: 4 },
  valueHot: { color: "#CC4808" },
})
