"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

type Tone = NonNullable<ListItem["tone"]>

/**
 * A receipt on a pastel gradient card: each item is a step on a thin rail, marked done (ink check),
 * failed (coral cross), live (pulsing lime) or waiting (dashed ring), with its value in the time column.
 */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <div {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.headline)}>
          <span>{title}</span>
          <span {...stylex.props(styles.headQuiet)}>{subtitle}</span>
        </h2>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.pill)}>
            {action}
          </button>
        ) : null}
      </div>
      <ol {...stylex.props(styles.log)}>
        {items.map((it, i) => {
          const tone: Tone = it.tone ?? "neutral"
          return (
            <li key={it.id} {...stylex.props(styles.entry)}>
              <span {...stylex.props(styles.time)}>{it.value}</span>
              <span aria-hidden {...stylex.props(styles.rail, i === items.length - 1 && styles.railEnd)}>
                <span {...stylex.props(styles.mark, styles[tone])}>
                  {tone === "positive" ? <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.6} /> : null}
                  {tone === "critical" ? <HugeiconsIcon icon={Cancel01Icon} size={11} strokeWidth={2.6} /> : null}
                </span>
              </span>
              <span {...stylex.props(styles.text)}>
                <span {...stylex.props(styles.title, tone === "neutral" && styles.titleWait, tone === "critical" && styles.titleFail)}>{it.title}</span>
                <span {...stylex.props(styles.sub)}>{it.meta}</span>
                {it.action ? (
                  <button type="button" onClick={() => onItemAction?.(it.id)} {...stylex.props(styles.pill, styles.rowPill)}>
                    {it.action}
                  </button>
                ) : null}
              </span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

const pulse = stylex.keyframes({ "0%, 100%": { transform: "scale(1)" }, "50%": { transform: "scale(1.25)" } })

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 22,
    minWidth: 0,
    padding: 24,
    borderRadius: 28,
    backgroundImage:
      "radial-gradient(70% 90% at 0% 0%, #F6D98A 0%, transparent 60%), radial-gradient(80% 100% at 100% 0%, #F2A9CF 0%, transparent 60%), radial-gradient(90% 90% at 70% 100%, #A9C3F2 0%, transparent 60%), linear-gradient(135deg, #F4C6A6, #D9B8EA)",
    color: "#141416",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 },
  headline: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    margin: 0,
    fontSize: 24,
    fontWeight: 500,
    letterSpacing: "-0.025em",
    lineHeight: 1.1,
    textWrap: "balance",
  },
  headQuiet: { color: "#524C57" },
  pill: {
    flexShrink: 0,
    minHeight: 44,
    paddingInline: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.6)",
    borderRadius: 999,
    backgroundColor: { default: "rgba(255,255,255,.4)", ":hover": "rgba(255,255,255,.62)" },
    color: "#141416",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#141416",
    outlineOffset: 2,
    backdropFilter: "blur(10px)",
  },
  log: { display: "grid", alignContent: "start", minWidth: 0, margin: 0, padding: 0, listStyle: "none" },
  entry: { display: "grid", gridTemplateColumns: "68px 18px minmax(0, 1fr)", columnGap: 12, minHeight: 50 },
  time: { paddingTop: 1, textAlign: "right", fontSize: 12.5, fontWeight: 600, lineHeight: 1.3, fontVariantNumeric: "tabular-nums", overflowWrap: "anywhere" },
  rail: {
    position: "relative",
    display: "flex",
    justifyContent: "center",
    "::before": { content: '""', position: "absolute", top: 18, bottom: -2, left: "50%", width: 1.5, marginLeft: -0.75, backgroundColor: "rgba(20,20,22,.22)" },
  },
  railEnd: { "::before": { display: "none" } },
  mark: { boxSizing: "border-box", position: "relative", zIndex: 1, display: "grid", placeItems: "center", width: 18, height: 18, borderRadius: 999 },
  positive: { backgroundColor: "#141416", color: "#FFFFFF" },
  critical: { backgroundColor: "#B0301C", color: "#FFFFFF" },
  warning: {
    backgroundColor: "#DDF247",
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#141416",
    animationName: pulse,
    animationDuration: "1.6s",
    animationIterationCount: "infinite",
  },
  neutral: { borderWidth: 1.5, borderStyle: "dashed", borderColor: "rgba(20,20,22,.45)" },
  text: { display: "grid", gap: 2, paddingBottom: 14, minWidth: 0 },
  title: { fontSize: 14.5, fontWeight: 600, lineHeight: 1.3 },
  titleWait: { fontWeight: 500, color: "#2E2E33" },
  titleFail: { color: "#B0301C" },
  rowPill: { justifySelf: "start", minHeight: 34, marginTop: 6, paddingInline: 14, fontSize: 13, fontWeight: 500 },
  sub: { fontSize: 13, lineHeight: 1.4, color: "#2E2E33" },
})
