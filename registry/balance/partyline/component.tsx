"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons"

import type { BalanceProps } from "../_contract"

/** A dark card: the balance in a raised tile with a white action, then quiet ledger lines and a thin meter. */
export function Balance({ title, subtitle, balance, runway, autoTopUp, usage, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction }: BalanceProps) {
  const pct = usage ? Math.max(0, Math.min(1, usage.value / (usage.max || 1))) : 0
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>

      <div {...stylex.props(styles.balance)}>
        <div {...stylex.props(styles.figure)}>
          <p {...stylex.props(styles.big)}>{balance}</p>
          <p {...stylex.props(styles.small)}>{runway}</p>
        </div>
        {primaryAction ? (
          <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.btn)}>
            <HugeiconsIcon icon={Add01Icon} size={17} strokeWidth={1.6} aria-hidden />
            {primaryAction}
          </button>
        ) : null}
      </div>

      {autoTopUp || usage ? (
        <dl {...stylex.props(styles.lines)}>
          {autoTopUp ? (
            <div {...stylex.props(styles.line)}>
              <dt>Auto top-up</dt>
              <dd {...stylex.props(styles.dd)}>
                {autoTopUp.enabled ? (
                  <>
                    <span {...stylex.props(styles.chip, styles.chipOn)}>On</span>
                    {autoTopUp.amount} below {autoTopUp.threshold}
                  </>
                ) : (
                  <span {...stylex.props(styles.chip)}>Off</span>
                )}
              </dd>
            </div>
          ) : null}
          {usage ? (
            <div {...stylex.props(styles.usage)}>
              <div {...stylex.props(styles.line, styles.total)}>
                <dt>{usage.label}</dt>
                <dd {...stylex.props(styles.dd)}>{Math.round(pct * 100)}%</dd>
              </div>
              <div
                role="meter"
                aria-label={usage.label}
                aria-valuemin={0}
                aria-valuemax={usage.max}
                aria-valuenow={usage.value}
                aria-valuetext={usage.caption}
                {...stylex.props(styles.meter)}
              >
                <div {...stylex.props(styles.meterFill, pct >= 0.8 && styles.meterWarn, styles.w(pct))} />
              </div>
              <p {...stylex.props(styles.note)}>{usage.caption}</p>
            </div>
          ) : null}
        </dl>
      ) : null}

      {secondaryAction ? (
        <footer {...stylex.props(styles.foot)}>
          <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.link)}>
            {secondaryAction}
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
  balance: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 12,
    flexWrap: "wrap",
    padding: 18,
    borderRadius: 22,
    backgroundColor: "#1C1B1F",
  },
  figure: { display: "grid", minWidth: 0 },
  big: { margin: 0, marginBottom: 4, fontSize: 40, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" },
  small: { margin: 0, fontSize: 13, color: "#A6A3AB", fontWeight: 300 },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    flexShrink: 0,
    height: 44,
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 14,
    backgroundColor: { default: "#FFFFFF", ":hover": "#E4E2DF" },
    color: "#111013",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  lines: { display: "grid", gap: 10, margin: 0, fontSize: 14 },
  line: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, color: "#A6A3AB" },
  dd: { display: "inline-flex", alignItems: "center", gap: 8, margin: 0, color: "#F5F4F2", fontVariantNumeric: "tabular-nums" },
  usage: { display: "grid", gap: 10 },
  total: { paddingTop: 10, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "rgba(255,255,255,.05)", color: "#F5F4F2", fontWeight: 500 },
  chip: {
    display: "inline-flex",
    alignItems: "center",
    height: 26,
    paddingInline: 10,
    boxSizing: "border-box",
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#3A383D",
    color: "#A6A3AB",
    fontSize: 12,
    fontWeight: 500,
  },
  chipOn: { borderColor: "#6ECC64", backgroundColor: "#6ECC64", color: "#0B0A0D" },
  meter: { height: 6, borderRadius: 999, backgroundColor: "#2A292D", overflow: "hidden" },
  meterFill: { height: "100%", backgroundColor: "#6ECC64", borderRadius: 999 },
  meterWarn: { backgroundColor: "#F2C14E" },
  w: (p: number) => ({ width: `${p * 100}%` }),
  note: { margin: 0, fontSize: 12, color: "#A6A3AB", fontWeight: 300 },
  foot: { display: "flex", paddingTop: 14, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "rgba(255,255,255,.05)" },
  link: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    minHeight: 28,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#A6A3AB",
    font: "inherit",
    fontSize: 13,
    textDecorationLine: { default: "none", ":hover": "underline" },
    textUnderlineOffset: 3,
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: 2,
  },
})
