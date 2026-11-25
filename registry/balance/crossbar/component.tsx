"use client"

import * as stylex from "@stylexjs/stylex"

import type { BalanceProps } from "../_contract"

const PHONE = "@media (max-width: 720px)"

/**
 * The page's one hero: a blue-to-cyan-to-yellow panel. White type on the blue upper part,
 * frosted white tiles with ink type on the light lower part.
 */
export function Balance({ title, subtitle, balance, runway, runwayDays, autoTopUp, usage, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction }: BalanceProps) {
  const pct = usage ? Math.min(1, usage.value / (usage.max || 1)) : 0
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {primaryAction || secondaryAction ? (
          <div {...stylex.props(styles.actions)}>
            {secondaryAction ? (
              <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.btn, styles.chip)}>
                {secondaryAction}
              </button>
            ) : null}
            {primaryAction ? (
              <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.btn, styles.light)}>
                {primaryAction}
              </button>
            ) : null}
          </div>
        ) : null}
      </header>

      <div {...stylex.props(styles.hero)}>
        <p {...stylex.props(styles.amount)}>{balance}</p>
        <p {...stylex.props(styles.runway)}>
          {runwayDays ? <span {...stylex.props(styles.badge)}>~{Math.round(runwayDays.value)} days</span> : null}
          {runway}
        </p>
      </div>

      {autoTopUp ? (
        <p {...stylex.props(styles.callout)}>
          <span {...stylex.props(styles.state, autoTopUp.enabled && styles.stateOn)}>Auto top-up {autoTopUp.enabled ? "on" : "off"}</span>
          {autoTopUp.enabled ? `Adds ${autoTopUp.amount} when the balance drops below ${autoTopUp.threshold}.` : `Set to add ${autoTopUp.amount} below ${autoTopUp.threshold}.`}
        </p>
      ) : null}

      {usage ? (
        <div {...stylex.props(styles.meterBlock)}>
          <div {...stylex.props(styles.meterHead)}>
            <span>{usage.label}</span>
            <strong {...stylex.props(styles.strong)}>{Math.round(pct * 100)}%</strong>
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
            <span {...stylex.props(styles.used, styles.w(pct))} />
          </div>
          <p {...stylex.props(styles.note)}>{usage.caption}</p>
        </div>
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
    gap: 18,
    minWidth: 0,
    padding: 24,
    borderRadius: { default: 32, [PHONE]: 24 },
    backgroundColor: "#0135FD",
    backgroundImage: "linear-gradient(180deg, #0135FD 0%, #1D5CFD 38%, #35CFFA 72%, #F2E58C 100%)",
    color: "#FFFFFF",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  titles: { display: "grid", gap: 2, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 160 },
  title: { margin: 0, fontSize: 18, fontWeight: 500, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#EAF0FF" },
  actions: { display: "flex", gap: 6, flexWrap: "wrap" },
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
    outlineColor: "#FFFFFF",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
  },
  light: { backgroundColor: { default: "#FFFFFF", ":hover": "#EFEFEF" }, color: "#161616" },
  chip: { backgroundColor: { default: "rgba(255,255,255,.16)", ":hover": "rgba(255,255,255,.26)" }, color: "#FFFFFF" },
  hero: { display: "grid", gap: 10 },
  amount: {
    margin: 0,
    fontSize: { default: 64, [PHONE]: 48 },
    fontWeight: 300,
    letterSpacing: "-0.035em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    overflowWrap: "anywhere",
  },
  runway: { margin: 0, display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, fontSize: 14, color: "#EAF0FF" },
  badge: { display: "inline-flex", alignItems: "center", height: 28, paddingInline: 12, borderRadius: 999, backgroundColor: "#161616", color: "#FFFFFF", fontSize: 13, fontWeight: 500, whiteSpace: "nowrap" },
  callout: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
    margin: 0,
    paddingBlock: 14,
    paddingInline: 18,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,.8)",
    color: "#161616",
    fontSize: 14,
    lineHeight: 1.5,
  },
  state: {
    display: "inline-flex",
    alignItems: "center",
    height: 26,
    paddingInline: 10,
    borderRadius: 999,
    backgroundColor: "#FF5401",
    color: "#161616",
    fontSize: 12,
    fontWeight: 500,
  },
  stateOn: { backgroundColor: "#161616", color: "#FFFFFF" },
  meterBlock: { display: "grid", gap: 8, padding: 18, borderRadius: 24, backgroundColor: "rgba(255,255,255,.8)", color: "#161616" },
  meterHead: { display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", fontSize: 13, color: "#4A4A4A" },
  strong: { color: "#161616", fontWeight: 500 },
  meter: { position: "relative", height: 12, borderRadius: 999, backgroundColor: "rgba(22,22,22,.12)", overflow: "hidden" },
  used: { position: "absolute", insetBlock: 0, left: 0, backgroundColor: "#161616", borderRadius: 999, transitionProperty: "width", transitionDuration: "300ms" },
  w: (p: number) => ({ width: `${p * 100}%` }),
  note: { margin: 0, fontSize: 12, color: "#4A4A4A" },
})
