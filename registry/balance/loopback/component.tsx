"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon, CreditCardIcon, Settings02Icon } from "@hugeicons/core-free-icons"

import type { BalanceProps } from "../_contract"

/** The page's one loud surface: an electric-blue card with a big light balance and a lime runway chip. */
export function Balance({ title, subtitle, balance, runway, runwayDays, autoTopUp, usage, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction }: BalanceProps) {
  const pct = usage ? Math.max(0, Math.min(100, (usage.value / (usage.max || 1)) * 100)) : 0
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <HugeiconsIcon icon={CreditCardIcon} size={16} strokeWidth={1.6} aria-hidden />
          {title}
        </h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>

      <div {...stylex.props(styles.main)}>
        <Figure text={balance} />
        {runwayDays ? (
          <p {...stylex.props(styles.runway, styles.split)}>
            <span {...stylex.props(styles.chip)}>
              About {Math.round(runwayDays.value)} {Math.round(runwayDays.value) === 1 ? "day" : "days"} left
            </span>
            <span {...stylex.props(styles.rate)}>{runway}</span>
          </p>
        ) : (
          <p {...stylex.props(styles.runway)}>
            <span {...stylex.props(styles.chip)}>{runway}</span>
          </p>
        )}
      </div>

      {autoTopUp ? (
        <dl {...stylex.props(styles.facts)}>
          <div {...stylex.props(styles.fact)}>
            <dt {...stylex.props(styles.dt)}>Auto top-up</dt>
            <dd {...stylex.props(styles.dd)}>
              {autoTopUp.enabled ? "On" : "Off"} · below {autoTopUp.threshold}, add {autoTopUp.amount}
            </dd>
          </div>
        </dl>
      ) : null}

      {usage ? (
        <div {...stylex.props(styles.spend)}>
          <div {...stylex.props(styles.spendRow)}>
            <span>{usage.label}</span>
          </div>
          <div role="meter" aria-label={usage.label} aria-valuemin={0} aria-valuemax={usage.max} aria-valuenow={usage.value} {...stylex.props(styles.track)}>
            <span {...stylex.props(styles.bar)} style={{ width: `${pct}%` }}>
              <span {...stylex.props(styles.cap)} />
            </span>
          </div>
          <p {...stylex.props(styles.small)}>{usage.caption}</p>
        </div>
      ) : null}

      {primaryAction || secondaryAction ? (
        <div {...stylex.props(styles.actions)}>
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.button, styles.primary)}>
              <HugeiconsIcon icon={Add01Icon} size={17} strokeWidth={1.6} aria-hidden />
              {primaryAction}
            </button>
          ) : null}
          {secondaryAction ? (
            <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.button, styles.secondary)}>
              <HugeiconsIcon icon={Settings02Icon} size={17} strokeWidth={1.6} aria-hidden />
              {secondaryAction}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

function Figure({ text }: { text: string }) {
  const m = /^([^\d-]*)(-?[\d.,:]+)(.*)$/.exec(text)
  const pre = m ? m[1] : ""
  const num = m ? m[2] : text
  const post = m ? m[3].trim() : ""
  return (
    <span {...stylex.props(styles.fig)}>
      {pre ? <span {...stylex.props(styles.figSmall)}>{pre}</span> : null}
      <span>{num}</span>
      {post ? <span {...stylex.props(styles.figSmall, styles.figAfter)}>{post}</span> : null}
    </span>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    width: "100%",
    minWidth: 0,
    padding: 20,
    backgroundColor: "#012FFF",
    color: "#FFFFFF",
    borderRadius: 4,
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 400 },
  subtitle: { margin: 0, fontSize: 12, color: "#D6DCFF" },
  main: { display: "grid", gap: 12, paddingTop: 4 },
  fig: {
    display: "inline-flex",
    alignItems: "flex-start",
    fontSize: { default: 60, "@media (max-width: 420px)": 48 },
    fontWeight: 300,
    letterSpacing: "-0.03em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },
  figSmall: { fontSize: "0.38em", fontWeight: 400, letterSpacing: 0, marginTop: "0.12em" },
  figAfter: { marginLeft: "0.12em" },
  runway: { margin: 0, display: "flex" },
  split: { alignItems: "center", gap: 8, flexWrap: "wrap" },
  rate: { fontSize: 14, color: "#D6DCFF" },
  chip: {
    display: "inline-flex",
    alignItems: "center",
    minHeight: 28,
    paddingBlock: 4,
    paddingInline: 12,
    boxSizing: "border-box",
    borderRadius: 14,
    backgroundColor: "#E2FF4D",
    color: "#0A0A0A",
    fontSize: 14,
    fontWeight: 500,
  },
  facts: { display: "grid", gap: 10, margin: 0 },
  fact: { display: "grid", gap: 2 },
  dt: { fontSize: 12, color: "#D6DCFF" },
  dd: { margin: 0, fontSize: 14 },
  spend: { display: "grid", gap: 10, padding: 14, borderRadius: 3, backgroundColor: "#2A50FF" },
  spendRow: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, fontSize: 13 },
  track: {
    position: "relative",
    height: 10,
    borderRadius: 3,
    backgroundColor: "#2A50FF",
    backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,.4) 0 1px, transparent 1px 5px)",
  },
  bar: { position: "absolute", insetBlock: 0, left: 0, display: "flex", justifyContent: "flex-end", borderRadius: 3, backgroundColor: "#FFFFFF" },
  cap: { width: 6, height: "100%", borderRadius: 2, backgroundColor: "#E2FF4D" },
  small: { margin: 0, fontSize: 12, color: "#D6DCFF" },
  actions: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: "auto" },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 40,
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
  },
  primary: { backgroundColor: { default: "#FFFFFF", ":hover": "#D6DCFF" }, color: "#0A0A0A" },
  secondary: { backgroundColor: { default: "#2A50FF", ":hover": "#012FFF" }, color: "#FFFFFF", borderColor: "#D6DCFF" },
})
