"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { BalanceProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** The acid-yellow block: the balance is the biggest number on the page, cents set small and raised. */
export function Balance({ title, subtitle, balance, runway, autoTopUp, usage, primaryAction, secondaryAction, onPrimaryAction }: BalanceProps) {
  const dot = balance.lastIndexOf(".")
  const whole = dot > 0 ? balance.slice(0, dot) : balance
  const cents = dot > 0 ? balance.slice(dot) : ""
  const m = /^([^\d-]*)(-?[\d.,:]+)(.*)$/.exec(whole)
  const pre = m ? m[1] : ""
  const num = m ? m[2] + m[3] : whole
  const pct = usage ? Math.max(0, Math.min(100, (usage.value / (usage.max || 1)) * 100)) : 0
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>

      <div {...stylex.props(styles.hero)}>
        <p {...stylex.props(styles.amount)}>
          <span {...stylex.props(styles.fig)}>
            {pre ? <span {...stylex.props(styles.pre)}>{pre}</span> : null}
            {num}
          </span>
          {cents ? <span {...stylex.props(styles.cents)}>{cents}</span> : null}
        </p>
        <p {...stylex.props(styles.runway)}>{runway}</p>
      </div>

      {usage ? (
        <div {...stylex.props(styles.month)}>
          <div {...stylex.props(styles.row)}>
            <span>{usage.label}</span>
          </div>
          <div role="meter" aria-label={usage.label} aria-valuemin={0} aria-valuemax={usage.max} aria-valuenow={usage.value} aria-valuetext={usage.caption} {...stylex.props(styles.track)}>
            <span {...stylex.props(styles.bar)} style={{ width: `${pct}%` }} />
          </div>
          <div {...stylex.props(styles.row)}>
            <span {...stylex.props(styles.num)}>{usage.caption}</span>
          </div>
        </div>
      ) : null}

      {autoTopUp ? (
        <p {...stylex.props(styles.status)}>
          <HugeiconsIcon icon={autoTopUp.enabled ? Tick02Icon : InformationCircleIcon} size={16} strokeWidth={1.6} aria-hidden />
          {autoTopUp.enabled ? `Auto top-up on: adds ${autoTopUp.amount} below ${autoTopUp.threshold}` : `Auto top-up off · threshold ${autoTopUp.threshold}`}
        </p>
      ) : null}

      {primaryAction || secondaryAction ? (
        <div {...stylex.props(styles.actions)}>
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.button, styles.solid)}>
              <HugeiconsIcon icon={Add01Icon} size={18} strokeWidth={1.6} aria-hidden />
              {primaryAction}
            </button>
          ) : null}
          {secondaryAction ? (
            <button type="button" {...stylex.props(styles.button, styles.light)}>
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
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: { default: 20, [PHONE]: 16 },
    width: "100%",
    minWidth: 0,
    padding: { default: 24, [PHONE]: 18 },
    backgroundColor: "#F1F42B",
    borderRadius: 22,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3 },
  title: { margin: 0, fontSize: { default: 18, [PHONE]: 17 }, fontWeight: 400, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#45461A" },
  hero: { display: "grid", gap: 8 },
  amount: { margin: 0, display: "flex", alignItems: "flex-start" },
  fig: { display: "inline-flex", alignItems: "flex-start", fontSize: { default: 56, "@media (max-width: 420px)": 46 }, fontWeight: 300, letterSpacing: "-0.035em", lineHeight: 1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  pre: { fontSize: "0.46em", fontWeight: 400, letterSpacing: 0, lineHeight: 1, marginTop: "0.12em", marginRight: "0.06em" },
  cents: { fontSize: 22, fontWeight: 300, marginTop: 6, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" },
  runway: { margin: 0, fontSize: 15, color: "#45461A" },
  month: { display: "grid", gap: 8 },
  row: { display: "flex", justifyContent: "space-between", gap: 8, fontSize: 14, color: "#45461A" },
  num: { color: "#0A0A0A", fontWeight: 500 },
  track: { height: 6, borderRadius: 999, backgroundColor: "#D2D51C", overflow: "hidden" },
  bar: { display: "block", height: "100%", borderRadius: 999, backgroundColor: "#0A0A0A" },
  status: { margin: 0, display: "flex", alignItems: "center", gap: 8, paddingBlock: 10, paddingInline: 14, borderRadius: 14, backgroundColor: "#F7F98C", fontSize: 13 },
  actions: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: "auto" },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    width: "100%",
    minWidth: 0,
    height: { default: 44, [PHONE]: 48 },
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 15,
    fontWeight: 400,
    whiteSpace: "nowrap",
    overflow: "hidden",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  solid: { backgroundColor: { default: "#0A0A0A", ":hover": "#2A2A2A" }, color: "#FFFFFF" },
  light: { backgroundColor: { default: "#FFFFFF", ":hover": "#F4F4F1" }, color: "#0A0A0A" },
})
