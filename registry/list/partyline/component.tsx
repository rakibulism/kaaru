"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, ArrowRight01Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

const iconFor = (tone: ListItem["tone"]) =>
  tone === "critical" || tone === "warning" ? Alert02Icon : tone === "positive" ? Tick02Icon : InformationCircleIcon

/** A dark card of field-tile rows: a round icon, the item and its meta, and the value as a chip on the right. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.list)}>
        {items.map((it) => (
          <li key={it.id} {...stylex.props(styles.row)}>
            <span aria-hidden {...stylex.props(styles.kind)}>
              <HugeiconsIcon icon={iconFor(it.tone)} size={16} strokeWidth={1.6} />
            </span>
            <div {...stylex.props(styles.main)}>
              <p {...stylex.props(styles.itemTitle)}>{it.title}</p>
              <p {...stylex.props(styles.meta)}>{it.meta}</p>
              {it.action ? (
                <button type="button" onClick={() => onItemAction?.(it.id)} {...stylex.props(styles.link, styles.rowLink)}>
                  {it.action}
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.6} aria-hidden />
                </button>
              ) : null}
            </div>
            {it.value ? <span {...stylex.props(styles.chip, styles[it.tone ?? "neutral"])}>{it.value}</span> : null}
          </li>
        ))}
      </ul>
      {action ? (
        <footer {...stylex.props(styles.foot)}>
          <button type="button" onClick={onAction} {...stylex.props(styles.link)}>
            {action}
            <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.6} aria-hidden />
          </button>
        </footer>
      ) : null}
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
    padding: { default: 24, "@media (max-width: 640px)": 18 },
    backgroundColor: "#141316",
    borderRadius: 28,
    color: "#F5F4F2",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#A6A3AB", fontWeight: 300 },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 6 },
  row: { display: "flex", alignItems: "center", gap: 12, padding: 12, borderRadius: 22, backgroundColor: "#222021" },
  kind: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 36,
    height: 36,
    flexShrink: 0,
    borderRadius: 999,
    backgroundColor: "#2A292D",
    color: "#F5F4F2",
  },
  main: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1 },
  itemTitle: { margin: 0, fontSize: { default: 14, [PHONE]: 16 }, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  meta: { margin: 0, fontSize: { default: 12, [PHONE]: 14 }, color: "#A6A3AB", fontWeight: 300, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  chip: {
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    height: 26,
    paddingInline: 10,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  },
  critical: { backgroundColor: "#F2C14E", color: "#0B0A0D" },
  warning: { backgroundColor: "transparent", borderWidth: 1, borderStyle: "solid", borderColor: "#F2C14E", color: "#F2C14E" },
  positive: { backgroundColor: "#6ECC64", color: "#0B0A0D" },
  neutral: { backgroundColor: "#2A292D", color: "#F5F4F2" },
  foot: { display: "flex", paddingTop: 14, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "rgba(255,255,255,.05)" },
  link: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    minHeight: 28,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#6ECC64",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    textDecorationLine: { default: "none", ":hover": "underline" },
    textUnderlineOffset: 3,
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: 2,
  },
  rowLink: { justifySelf: "start", minHeight: { default: 28, [PHONE]: 44 }, fontSize: { default: 13, [PHONE]: 15 } },
})
