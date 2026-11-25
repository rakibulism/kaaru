"use client"

import { useId } from "react"
import * as stylex from "@stylexjs/stylex"

import type { BalanceProps } from "../_contract"

export function Balance({ title, subtitle, balance, runway, runwayDays, autoTopUp, usage, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction }: BalanceProps) {
  const id = useId()
  const horizon = runwayDays ? Math.max(1, runwayDays.max) : 1
  const runAt = runwayDays ? Math.min(100, Math.max(0, (runwayDays.value / horizon) * 100)) : 0
  /* The hatched low zone: a runway in the first quarter of the horizon is short. */
  const lowAt = 25
  const step = horizon <= 30 ? 5 : horizon <= 90 ? 10 : Math.ceil(horizon / 12)
  const at = usage ? Math.min(100, Math.max(0, (usage.value / (usage.max || 1)) * 100)) : 0
  return (
    <section aria-labelledby={id} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 id={id} {...stylex.props(styles.title)}>
          {title}
        </h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>

      <div {...stylex.props(styles.top)}>
        <div {...stylex.props(styles.balance)}>
          <span {...stylex.props(styles.value)}>{balance}</span>
          <span {...stylex.props(styles.runway)}>{runway}</span>
        </div>
        {runwayDays ? (
          <div {...stylex.props(styles.meter)}>
            <span {...stylex.props(styles.label)}>Runway</span>
            <div {...stylex.props(styles.track, styles.runTrack)} role="img" aria-label={runway}>
              <span {...stylex.props(styles.lowZone, styles.width(lowAt))} />
              <span {...stylex.props(styles.runFill, styles.width(runAt))} />
              {Array.from({ length: Math.floor(horizon / step) + 1 }, (_, i) => (
                <span key={i} {...stylex.props(styles.tick, styles.left(((i * step) / horizon) * 100), i % 2 === 0 && styles.tickMajor)} />
              ))}
              <span {...stylex.props(styles.marker, styles.left(runAt))}>
                <span {...stylex.props(styles.markerLabel, runAt < 12 ? styles.markerStart : runAt > 88 ? styles.markerEnd : null)}>~{Math.round(runwayDays.value)} days</span>
              </span>
            </div>
            <div {...stylex.props(styles.scale)} aria-hidden>
              <span>Today</span>
              <span>{Math.round(runwayDays.max)} days</span>
            </div>
          </div>
        ) : null}
        {usage ? (
          <div {...stylex.props(styles.meter, runwayDays && styles.meterWide)}>
            <span {...stylex.props(styles.label)}>{usage.label}</span>
            <div {...stylex.props(styles.track)} role="img" aria-label={usage.caption}>
              <span {...stylex.props(styles.fill, styles.width(at))} />
              {Array.from({ length: 13 }, (_, i) => (
                <span key={i} {...stylex.props(styles.tick, styles.left((i / 12) * 100), i % 3 === 0 && styles.tickMajor)} />
              ))}
              <span {...stylex.props(styles.marker, styles.left(at))} />
            </div>
            <span {...stylex.props(styles.caption)}>{usage.caption}</span>
          </div>
        ) : null}
      </div>

      {autoTopUp ? (
        <div {...stylex.props(styles.rule)}>
          <span {...stylex.props(styles.ruleText)}>
            <span {...stylex.props(styles.ruleName)}>Auto top-up</span>
            <span {...stylex.props(styles.ruleDetail)}>
              {autoTopUp.threshold} → +{autoTopUp.amount}
            </span>
          </span>
          <span {...stylex.props(styles.chip, autoTopUp.enabled ? styles.chipOn : styles.chipOff)}>
            <span aria-hidden {...stylex.props(styles.chipDot)} />
            {autoTopUp.enabled ? "On" : "Off"}
          </span>
        </div>
      ) : null}

      {primaryAction || secondaryAction ? (
        <div {...stylex.props(styles.actions)}>
          {secondaryAction ? <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.btn, styles.outline)}>{secondaryAction}</button> : null}
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.btn, styles.solid)}>
              {primaryAction}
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
    gap: 16,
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
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 16, fontWeight: 400, letterSpacing: "-0.005em" },
  subtitle: { margin: 0, fontSize: 13, color: "#99A8A3" },
  top: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24, alignItems: "end" },
  balance: { display: "grid", gap: 6 },
  value: { fontSize: 38, fontWeight: 300, letterSpacing: "-0.035em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  runway: { fontSize: 13, color: "#99A8A3" },
  meter: { display: "grid", gap: 6, minWidth: 0 },
  label: { fontSize: 12, color: "#99A8A3" },
  track: { position: "relative", height: 22, borderRadius: 6, backgroundColor: "#081014" },
  fill: {
    position: "absolute",
    top: 8,
    height: 6,
    left: 0,
    borderRadius: 999,
    backgroundImage: "linear-gradient(90deg, #4FBF8F, #F2B45A 75%, #E65753)",
  },
  tick: { position: "absolute", bottom: 0, width: 1, height: 4, backgroundColor: "rgba(255,255,255,0.15)" },
  tickMajor: { height: 7 },
  marker: { position: "absolute", top: -3, bottom: -3, width: 3, marginLeft: -1.5, borderRadius: 2, backgroundColor: "#F2F4F3" },
  meterWide: { gridColumn: "1 / -1" },
  runTrack: { marginTop: 18 },
  lowZone: {
    position: "absolute",
    insetBlock: 0,
    left: 0,
    borderRadius: "6px 0 0 6px",
    backgroundImage: "repeating-linear-gradient(135deg, rgba(230,87,83,0.28) 0 4px, transparent 4px 8px)",
  },
  runFill: {
    position: "absolute",
    top: 8,
    height: 6,
    left: 0,
    borderRadius: 999,
    backgroundImage: "linear-gradient(90deg, #E65753, #F2B45A 30%, #4FBF8F 60%)",
  },
  markerLabel: { position: "absolute", bottom: "100%", left: "50%", transform: "translateX(-50%)", marginBottom: 4, fontSize: 12, color: "#F2F4F3", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" },
  markerStart: { left: 0, transform: "none" },
  markerEnd: { left: "auto", right: 0, transform: "none" },
  scale: { display: "flex", justifyContent: "space-between", fontSize: 11, color: "#99A8A3" },
  caption: { fontSize: 12, color: "#F2F4F3", fontVariantNumeric: "tabular-nums" },
  width: (v: number) => ({ width: `${v}%` }),
  left: (v: number) => ({ left: `${v}%` }),
  rule: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    padding: 14,
    borderRadius: 16,
    backgroundColor: "#252D2F",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderTopColor: "rgba(255,255,255,0.07)",
  },
  ruleText: { display: "grid", gap: 2, minWidth: 0 },
  ruleName: { fontSize: 14 },
  ruleDetail: { fontSize: 12, color: "#99A8A3", fontVariantNumeric: "tabular-nums" },
  chip: { display: "inline-flex", alignItems: "center", gap: 6, height: 24, paddingInline: 10, borderRadius: 999, fontSize: 12, flexShrink: 0 },
  chipOn: { backgroundColor: "#1D3E2E", color: "#3DDC68" },
  chipOff: { backgroundColor: "#43262A", color: "#FF7A72" },
  chipDot: { width: 6, height: 6, borderRadius: 999, backgroundColor: "currentColor" },
  actions: { display: "flex", flexWrap: "wrap", justifyContent: "flex-end", gap: 8 },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexGrow: { default: 0, "@media (max-width: 600px)": 1 },
    height: 40,
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#3DDC68",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  outline: { backgroundColor: { default: "#2A2C2E", ":hover": "#373739" }, borderTopColor: "rgba(255,255,255,0.07)", color: "#F2F4F3" },
  solid: { backgroundColor: { default: "#F2F4F3", ":hover": "#FFFFFF" }, color: "#14181A", fontWeight: 500 },
})
