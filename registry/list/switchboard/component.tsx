"use client"

import { useId } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, CheckmarkCircle02Icon, Clock01Icon, InformationCircleIcon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

type Tone = NonNullable<ListItem["tone"]>

const ORDER: Tone[] = ["critical", "warning", "neutral", "positive"]
const WORD: Record<Tone, string> = { critical: "Urgent", warning: "Soon", neutral: "Info", positive: "Done" }
const ICON = { critical: Alert02Icon, warning: Clock01Icon, neutral: InformationCircleIcon, positive: CheckmarkCircle02Icon }

export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  const id = useId()
  const tones = ORDER.filter((t) => items.some((i) => (i.tone ?? "neutral") === t))
  return (
    <section aria-labelledby={id} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 id={id} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.ghost)}>
            {action}
          </button>
        ) : null}
      </header>

      {tones.length > 1 ? (
        <div {...stylex.props(styles.counts, styles.cols(tones.length))}>
          {tones.map((t) => (
            <span key={t} {...stylex.props(styles.count, COUNT[t])}>
              <span {...stylex.props(styles.countN)}>{items.filter((i) => (i.tone ?? "neutral") === t).length}</span>
              {WORD[t]}
            </span>
          ))}
        </div>
      ) : null}

      <ul {...stylex.props(styles.list)}>
        {items.map((i, n) => {
          const tone: Tone = i.tone ?? "neutral"
          return (
            <li key={i.id} {...stylex.props(styles.item, n === items.length - 1 && styles.itemLast)}>
              <span {...stylex.props(styles.icon, ICON_TONE[tone])}>
                <HugeiconsIcon icon={ICON[tone]} size={16} strokeWidth={1.6} aria-hidden />
              </span>
              <div {...stylex.props(styles.body)}>
                <p {...stylex.props(styles.itemTitle)}>{i.title}</p>
                <p {...stylex.props(styles.meta)}>{i.meta}</p>
                <div {...stylex.props(styles.row)}>
                  <span {...stylex.props(styles.chip, CHIP[tone])}>{WORD[tone]}</span>
                  {i.value ? <span {...stylex.props(styles.value)}>{i.value}</span> : null}
                  {i.action ? (
                    <button type="button" onClick={() => onItemAction?.(i.id)} {...stylex.props(styles.rail)}>
                      {i.action}
                    </button>
                  ) : null}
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
    display: "flex",
    flexDirection: "column",
    gap: 14,
    minWidth: 0,
    padding: 20,
    backgroundColor: "#1B2224",
    backgroundImage: "linear-gradient(165deg, rgba(255,255,255,0.035), rgba(255,255,255,0) 55%)",
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.06)",
    color: "#F2F4F3",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  headText: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 16, fontWeight: 400, letterSpacing: "-0.005em" },
  subtitle: { margin: 0, fontSize: 13, color: "#99A8A3" },
  ghost: {
    height: 30,
    paddingInline: 10,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#2E3739" },
    color: "#F2F4F3",
    font: "inherit",
    fontSize: 13,
    cursor: "pointer",
    outlineColor: "#3DDC68",
  },
  counts: { display: "grid", gap: 8 },
  cols: (n: number) => ({ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }),
  count: { display: "flex", alignItems: "baseline", flexWrap: "wrap", gap: 8, paddingBlock: 10, paddingInline: 12, borderRadius: 12, fontSize: 12, minWidth: 0 },
  countN: { fontSize: 24, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1 },
  cBad: { backgroundColor: "#43262A", color: "#FF7A72" },
  cWarn: { backgroundColor: "#3F3423", color: "#F2B45A" },
  cInfo: { backgroundColor: "#1E3538", color: "#7CC4CC" },
  cGood: { backgroundColor: "#1D3E2E", color: "#3DDC68" },
  list: { display: "grid", margin: 0, padding: 0, listStyle: "none" },
  item: {
    position: "relative",
    display: "flex",
    gap: 14,
    paddingBottom: 16,
    "::before": {
      content: '""',
      position: "absolute",
      left: 17,
      top: 40,
      bottom: 4,
      width: 0,
      borderLeftWidth: 1,
      borderLeftStyle: "dashed",
      borderLeftColor: "rgba(255,255,255,0.08)",
    },
  },
  itemLast: { paddingBottom: 0, "::before": { display: "none" } },
  icon: { position: "relative", zIndex: 1, display: "inline-grid", placeItems: "center", width: 36, height: 36, flexShrink: 0, borderRadius: 999 },
  iBad: { backgroundColor: "#43262A", color: "#FF7A72", outlineWidth: 1, outlineStyle: "solid", outlineColor: "rgba(230,87,83,0.35)", outlineOffset: 3 },
  iWarn: { backgroundColor: "#3F3423", color: "#F2B45A" },
  iInfo: { backgroundColor: "#1E3538", color: "#7CC4CC" },
  iGood: { backgroundColor: "#1D3E2E", color: "#3DDC68" },
  body: { display: "grid", gap: 4, minWidth: 0 },
  itemTitle: { margin: 0, fontSize: 14, fontWeight: 400 },
  meta: { margin: 0, fontSize: 13, color: "#99A8A3" },
  row: { display: "flex", alignItems: "center", gap: 8, marginTop: 4, flexWrap: "wrap" },
  chip: { display: "inline-flex", alignItems: "center", height: 24, paddingInline: 10, borderRadius: 999, fontSize: 12, whiteSpace: "nowrap" },
  value: { fontSize: 15, fontWeight: 300, fontVariantNumeric: "tabular-nums" },
  // The source's rail button; its inset highlight is a 1px line here.
  rail: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 30,
    paddingInline: 10,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.06)",
    borderRadius: 999,
    backgroundColor: { default: "#2A2C2E", ":hover": "#373739" },
    color: "#F2F4F3",
    font: "inherit",
    fontSize: 13,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#3DDC68",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "120ms",
  },
})

const COUNT: Record<Tone, stylex.StyleXStyles> = { critical: styles.cBad, warning: styles.cWarn, neutral: styles.cInfo, positive: styles.cGood }
const CHIP = COUNT
const ICON_TONE: Record<Tone, stylex.StyleXStyles> = { critical: styles.iBad, warning: styles.iWarn, neutral: styles.iInfo, positive: styles.iGood }
