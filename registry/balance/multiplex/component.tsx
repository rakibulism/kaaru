"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { BalanceProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** The acid-yellow block: the balance is the biggest number on the page, cents set small and raised. */
export function Balance({ title, subtitle, balance, runway, runwayDays, autoTopUp, usage, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction }: BalanceProps) {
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

      {runwayDays ? <Ruler value={runwayDays.value} max={runwayDays.max} label={runway} /> : null}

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
            <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.button, styles.light)}>
              {secondaryAction}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

/**
 * The tick-mark ruler: one tick per day ahead (a tall one each week), a pin for today, an outlined
 * pin where the balance runs out, and a white dot at month end. Days past the run-out fade to olive.
 */
function Ruler({ value, max, label }: { value: number; max: number; label: string }) {
  const span = Math.max(1, Math.round(max))
  const step = Math.ceil(span / 60)
  const ticks = Math.floor(span / step)
  const out = Math.max(0, Math.min(value, span))
  const at = (out / span) * 100
  const nearEnd = at > 60
  const nearStart = at < 33
  return (
    <div role="img" aria-label={label} {...stylex.props(styles.ruler)}>
      <div {...stylex.props(styles.ticks)}>
        {Array.from({ length: ticks + 1 }, (_, i) => (
          <span key={i} {...stylex.props(styles.tick, (i * step) % 7 === 0 && styles.tickTall, i * step > out && styles.tickPast)} />
        ))}
      </div>
      <span {...stylex.props(styles.pin)} style={{ left: "0%" }} />
      <span {...stylex.props(styles.dot)} style={{ left: "100%" }} />
      <span {...stylex.props(styles.pin, styles.pinOut)} style={{ left: `${at}%` }} />
      {!nearStart ? (
        <span {...stylex.props(styles.label)} style={{ left: "0%" }}>
          Today
        </span>
      ) : null}
      {!nearEnd ? (
        <span {...stylex.props(styles.label, styles.end)} style={{ left: "100%" }}>
          Month end
        </span>
      ) : null}
      <span {...stylex.props(styles.label, styles.strong, nearEnd ? styles.end : !nearStart && styles.mid)} style={{ left: nearEnd ? "100%" : nearStart ? "0%" : `${at}%` }}>
        {value > span ? `Past month end · ${Math.round(value)} days` : `Runs out · day ${Math.round(value)}`}
      </span>
    </div>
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
  ruler: { position: "relative", paddingTop: 10, paddingBottom: 26, marginInline: 5 },
  ticks: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", height: 16 },
  tick: { width: 1, height: 7, backgroundColor: "#0A0A0A" },
  tickTall: { height: 15 },
  tickPast: { backgroundColor: "#D2D51C" },
  pin: { position: "absolute", top: 0, width: 8, height: 8, marginLeft: -4, borderRadius: 1, backgroundColor: "#0A0A0A" },
  pinOut: { top: -2, width: 10, height: 10, marginLeft: -5, boxSizing: "border-box", borderWidth: 2, borderStyle: "solid", borderColor: "#0A0A0A", backgroundColor: "#F1F42B" },
  dot: { position: "absolute", top: 1, width: 7, height: 7, marginLeft: -3.5, borderRadius: 999, backgroundColor: "#FFFFFF", outlineWidth: 1, outlineStyle: "solid", outlineColor: "#0A0A0A" },
  label: { position: "absolute", bottom: 0, fontSize: 12, color: "#45461A", whiteSpace: "nowrap" },
  mid: { transform: "translateX(-50%)" },
  end: { transform: "translateX(-100%)" },
  strong: { color: "#0A0A0A", fontWeight: 500 },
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
