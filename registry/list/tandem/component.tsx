"use client"

import type { ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

type Tone = NonNullable<ListItem["tone"]>

const ICON = { critical: Alert02Icon, warning: Alert02Icon, neutral: InformationCircleIcon, positive: Tick02Icon } as const

/** A value in a pill whose fill and dot shape carry the tone: lime round, yellow ring, violet square. */
function Tag({ tone, children }: { tone: Tone; children: ReactNode }) {
  if (tone === "neutral") return <span {...stylex.props(s.plain)}>{children}</span>
  return (
    <span {...stylex.props(s.tag, s[tone])}>
      <span aria-hidden {...stylex.props(s.dot, s[`${tone}Dot`])} />
      {children}
    </span>
  )
}

/** Rows in a gray tile: a rounded icon square (violet when urgent), a small meta line over the title, the value in a tone pill. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.text)}>
          <h2 {...stylex.props(s.h2)}>{title}</h2>
          <p {...stylex.props(s.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(s.btn)}>
            {action}
          </button>
        ) : null}
      </header>
      <ul {...stylex.props(s.list)}>
        {items.map((it) => {
          const tone = it.tone ?? "neutral"
          return (
            <li key={it.id} {...stylex.props(s.row)}>
              <span {...stylex.props(s.icon, tone === "critical" && s.high)}>
                <HugeiconsIcon icon={ICON[tone]} size={18} strokeWidth={1.6} aria-hidden />
              </span>
              <div {...stylex.props(s.body)}>
                <p {...stylex.props(s.meta)}>{it.meta}</p>
                <p {...stylex.props(s.title)}>{it.title}</p>
              </div>
              {it.value ? <Tag tone={tone}>{it.value}</Tag> : null}
              {it.action ? (
                <button type="button" onClick={() => onItemAction?.(it.id)} {...stylex.props(s.btn)}>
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

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    minWidth: 0,
    padding: 22,
    backgroundColor: "#E8E7EE",
    borderRadius: 16,
    color: "#0B0B0F",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  h2: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 14, color: "#5E5D63" },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    height: 34,
    paddingInline: 14,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#D6D5DD",
    borderRadius: 999,
    backgroundColor: { default: "#F4F3F8", ":hover": "#FFFFFF" },
    color: "#0B0B0F",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
    outlineColor: "#7000FF",
    outlineOffset: 2,
  },
  list: { display: "grid", margin: 0, padding: 0, listStyle: "none" },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    paddingBlock: 12,
    flexWrap: "wrap",
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "#DCDBE2",
  },
  icon: { display: "inline-grid", placeItems: "center", width: 36, height: 36, flexShrink: 0, borderRadius: 10, backgroundColor: "#F4F3F8", color: "#0B0B0F" },
  high: { backgroundColor: "#7000FF", color: "#FFFFFF" },
  body: { display: "grid", gap: 2, flexGrow: 1, flexShrink: 1, flexBasis: 180, minWidth: 0 },
  meta: { margin: 0, fontSize: 12, color: "#5E5D63" },
  title: { margin: 0, fontSize: 15, fontWeight: 500 },
  plain: { fontSize: 14, fontWeight: 500, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  tag: { display: "inline-flex", alignItems: "center", gap: 6, height: 26, paddingInline: 10, borderRadius: 999, fontSize: 14, fontWeight: 500, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" },
  positive: { backgroundColor: "#90FF00", color: "#0B0B0F" },
  warning: { backgroundColor: "#FFCB2E", color: "#0B0B0F" },
  critical: { backgroundColor: "#7000FF", color: "#FFFFFF" },
  dot: { width: 7, height: 7, flexShrink: 0, borderRadius: 999 },
  positiveDot: { backgroundColor: "#0B0B0F" },
  warningDot: { borderWidth: 1.5, borderStyle: "solid", borderColor: "#0B0B0F" },
  criticalDot: { backgroundColor: "#FFFFFF", borderRadius: 1 },
})
