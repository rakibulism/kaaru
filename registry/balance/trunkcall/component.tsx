"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Clock01Icon } from "@hugeicons/core-free-icons"

import type { BalanceProps } from "../_contract"

/** The lime wallet card: a huge thin balance with a raised currency sign, hairline rows, the runway, and an auto top-up tile. */
export function Balance({ title, subtitle, balance, runway, autoTopUp, usage, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction }: BalanceProps) {
  const m = /^([^\d\-−]*)(.*)$/.exec(balance)
  const sign = m?.[1].trim() ?? ""
  const amount = m?.[2] ?? balance
  const pct = usage ? Math.max(0, Math.min(100, (usage.value / usage.max) * 100)) : 0
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>

      <div {...stylex.props(styles.hero)}>
        <p {...stylex.props(styles.big)} aria-label={balance}>
          {sign ? <span {...stylex.props(styles.sign)}>{sign}</span> : null}
          {amount}
        </p>
        {primaryAction ? (
          <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.button, styles.solid)}>
            {primaryAction}
          </button>
        ) : null}
      </div>

      {usage ? (
        <div {...stylex.props(styles.usage)}>
          <div {...stylex.props(styles.row)}>
            <span {...stylex.props(styles.k)}>{usage.label}</span>
            <span {...stylex.props(styles.v)}>{usage.caption}</span>
          </div>
          <div role="meter" aria-label={usage.label} aria-valuemin={0} aria-valuemax={usage.max} aria-valuenow={usage.value} {...stylex.props(styles.track)}>
            <span {...stylex.props(styles.bar)} style={{ width: `${pct}%` }} />
          </div>
        </div>
      ) : null}

      <p {...stylex.props(styles.runway)}>
        <HugeiconsIcon icon={Clock01Icon} size={16} strokeWidth={1.6} aria-hidden />
        <span>{runway}</span>
      </p>

      {autoTopUp || secondaryAction ? (
        <div {...stylex.props(styles.auto)}>
          {autoTopUp ? (
            <div {...stylex.props(styles.autoText)}>
              <p {...stylex.props(styles.autoTitle)}>Auto top-up {autoTopUp.enabled ? "is on" : "is off"}</p>
              <p {...stylex.props(styles.autoDetail)}>
                {autoTopUp.enabled ? `Adds ${autoTopUp.amount} when the balance falls below ${autoTopUp.threshold}` : `Off · would add ${autoTopUp.amount} below ${autoTopUp.threshold}`}
              </p>
            </div>
          ) : (
            <span {...stylex.props(styles.autoText)} />
          )}
          {secondaryAction ? (
            <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.button, styles.sm, styles.outline)}>
              {secondaryAction}
            </button>
          ) : null}
        </div>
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
    backgroundColor: "#DFF3A6",
    borderRadius: 24,
    color: "#1E2812",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 15, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#545E47" },
  hero: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12, flexWrap: "wrap", paddingBlock: 8 },
  big: {
    margin: 0,
    display: "inline-flex",
    alignItems: "baseline",
    fontSize: { default: 64, "@media (max-width: 420px)": 52 },
    fontWeight: 300,
    letterSpacing: "-0.03em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },
  sign: { alignSelf: "flex-start", marginTop: "0.18em", marginRight: "0.08em", fontSize: "0.42em", fontWeight: 400, letterSpacing: 0, color: "#545E47" },
  usage: { display: "grid", gap: 8, paddingTop: 9, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "rgba(60,70,40,0.09)" },
  row: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  k: { fontSize: 14 },
  v: { fontSize: 14, color: "#545E47", fontVariantNumeric: "tabular-nums" },
  track: { position: "relative", height: 6, borderRadius: 999, backgroundColor: "rgba(60,70,40,0.12)", overflow: "hidden" },
  bar: { position: "absolute", insetBlock: 0, left: 0, borderRadius: 999, backgroundColor: "#1E2812" },
  runway: { margin: 0, marginTop: "auto", display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "#1E2812" },
  auto: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingBlock: 12,
    paddingInline: 16,
    borderRadius: 16,
    backgroundColor: "rgba(120,128,100,0.10)",
    flexWrap: "wrap",
  },
  autoText: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexBasis: 180 },
  autoTitle: { margin: 0, fontSize: 14, fontWeight: 500 },
  autoDetail: { margin: 0, fontSize: 13, color: "#545E47" },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 42,
    paddingInline: 18,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
    outlineColor: "#1E2812",
    outlineOffset: 2,
  },
  sm: { height: 34, paddingInline: 14, fontSize: 13 },
  solid: { backgroundColor: { default: "#1E2812", ":hover": "#344126" }, color: "#EAF7B4" },
  outline: { backgroundColor: { default: "rgba(120,128,100,0.10)", ":hover": "rgba(120,128,100,0.17)" }, color: "#1E2812" },
})
