"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Cancel01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * One dark panel, not a stack of cards: each item leads with its value in the stat style
 * (big, thin, a yellow tick when it needs action), then one quiet line. Hairline dividers;
 * each item can be dismissed. On phones it becomes a grouped list with the value on the right.
 */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  const [hidden, setHidden] = useState<string[]>([])
  const visible = items.filter((i) => !hidden.includes(i.id))

  return (
    <section {...stylex.props(styles.panel)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 {...stylex.props(styles.heading)}>
            {title}
            {visible.length ? <span {...stylex.props(styles.count)}>{visible.length}</span> : null}
          </h2>
          <p {...stylex.props(styles.sub)}>{subtitle}</p>
        </div>
        {hidden.length ? (
          <button type="button" onClick={() => setHidden([])} {...stylex.props(styles.link)}>
            Show dismissed
          </button>
        ) : action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.link)}>
            {action}
            <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.6} aria-hidden />
          </button>
        ) : null}
      </header>
      {visible.length === 0 ? (
        <p {...stylex.props(styles.empty)}>
          <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={1.6} aria-hidden />
          Nothing needs your attention right now.
        </p>
      ) : (
        <div {...stylex.props(styles.clip)}>
          <ul {...stylex.props(styles.list)}>
            {visible.map((it) => {
              const urgent = it.tone === "critical" || it.tone === "warning"
              return (
                <li key={it.id} {...stylex.props(styles.item)}>
                  <p {...stylex.props(styles.label)}>{it.title}</p>
                  <p {...stylex.props(styles.valueRow)}>
                    <span {...stylex.props(styles.value)}>{it.value ?? "—"}</span>
                    {urgent ? <span aria-hidden {...stylex.props(styles.tick, it.tone === "warning" && styles.tickSoft)} /> : null}
                    {it.tone === "positive" ? <span aria-hidden {...stylex.props(styles.tick, styles.tickGood)} /> : null}
                    {urgent ? <span {...stylex.props(styles.sr)}> (needs action)</span> : null}
                  </p>
                  <p {...stylex.props(styles.detail)}>{it.meta}</p>
                  {it.action ? (
                    <div {...stylex.props(styles.actionRow)}>
                      <button type="button" onClick={() => onItemAction?.(it.id)} {...stylex.props(styles.rowAction)}>
                        {it.action}
                        <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.6} aria-hidden />
                      </button>
                    </div>
                  ) : null}
                  <button type="button" aria-label={`Dismiss: ${it.title}`} onClick={() => setHidden((h) => [...h, it.id])} {...stylex.props(styles.dismiss)}>
                    <HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={1.6} aria-hidden />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}

const styles = stylex.create({
  panel: {
    boxSizing: "border-box",
    width: "100%",
    display: "grid",
    gap: { default: 12, [PHONE]: 10 },
    minWidth: 0,
    padding: 8,
    paddingTop: 20,
    backgroundColor: "#141316",
    borderRadius: 28,
    color: "#F5F4F2",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap", paddingInline: 16 },
  titles: { display: "grid", gap: 4, minWidth: 0 },
  heading: { display: "flex", alignItems: "center", gap: 8, margin: 0, fontSize: 15, fontWeight: 400 },
  count: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 22,
    height: 22,
    paddingInline: 7,
    boxSizing: "border-box",
    borderRadius: 999,
    backgroundColor: "#F2C14E",
    color: "#0B0A0D",
    fontSize: 12,
    fontWeight: 600,
  },
  sub: { margin: 0, fontSize: 13, color: "#A6A3AB", fontWeight: 300 },
  // Hairlines drawn as cell edges; the clip hides the outer ones so every divider shows once.
  clip: { overflow: "hidden", borderRadius: 22, backgroundColor: "#141316" },
  list: {
    listStyle: "none",
    margin: 0,
    marginRight: -1,
    marginBottom: -1,
    padding: 0,
    display: "grid",
    gridTemplateColumns: { default: "repeat(auto-fit, minmax(220px, 1fr))", [PHONE]: "minmax(0, 1fr)" },
  },
  item: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [PHONE]: "minmax(0, 1fr) auto" },
    gridTemplateAreas: { default: '"label" "value" "detail" "action"', [PHONE]: '"label value" "detail detail" "action action"' },
    alignContent: "start",
    columnGap: 12,
    rowGap: { default: 8, [PHONE]: 6 },
    padding: { default: 18, [PHONE]: 16 },
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderRightStyle: "solid",
    borderBottomStyle: "solid",
    borderRightColor: "rgba(255,255,255,.05)",
    borderBottomColor: "rgba(255,255,255,.05)",
  },
  label: {
    gridArea: "label",
    margin: 0,
    minWidth: 0,
    paddingRight: { default: 28, [PHONE]: 36 },
    fontSize: { default: 14, [PHONE]: 16 },
    color: { default: "#A6A3AB", [PHONE]: "#F5F4F2" },
  },
  valueRow: { gridArea: "value", margin: 0, display: "flex", alignItems: "flex-start", gap: 6, justifyContent: { default: "flex-start", [PHONE]: "flex-end" } },
  value: { fontSize: { default: 40, [PHONE]: 24 }, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  tick: { width: 3, height: { default: 12, [PHONE]: 9 }, marginTop: 4, borderRadius: 2, backgroundColor: "#F2C14E", flexShrink: 0 },
  tickSoft: { backgroundColor: "#C99A3A" },
  tickGood: { backgroundColor: "#6ECC64" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
  detail: { gridArea: "detail", margin: 0, fontSize: { default: 13, [PHONE]: 14 }, lineHeight: 1.45, color: "#A6A3AB", fontWeight: 300, paddingRight: { default: 0, [PHONE]: 36 } },
  actionRow: { gridArea: "action", display: "flex", minWidth: 0, paddingRight: { default: 0, [PHONE]: 36 } },
  rowAction: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    minHeight: { default: 28, [PHONE]: 44 },
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#6ECC64",
    font: "inherit",
    fontSize: { default: 13, [PHONE]: 15 },
    fontWeight: 500,
    textAlign: "left",
    textDecorationLine: { default: "none", ":hover": "underline" },
    textUnderlineOffset: 3,
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: 2,
  },
  // Quiet until you reach for it: faint at rest, full on hover or keyboard focus.
  dismiss: {
    position: "absolute",
    top: { default: 12, [PHONE]: "auto" },
    bottom: { default: "auto", [PHONE]: 8 },
    right: { default: 12, [PHONE]: 8 },
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: { default: 28, [PHONE]: 44 },
    height: { default: 28, [PHONE]: 44 },
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#2A292D" },
    color: "#8A8790",
    opacity: { default: 0.6, ":hover": 1, ":focus-visible": 1 },
    cursor: "pointer",
    outlineColor: "#6ECC64",
    transitionProperty: "opacity",
    transitionDuration: "150ms",
  },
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
  empty: { display: "flex", alignItems: "center", gap: 8, margin: 0, padding: 18, fontSize: 14, color: "#A6A3AB" },
})
