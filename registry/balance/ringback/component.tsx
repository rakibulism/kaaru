"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { BalanceProps } from "../_contract"

/** The black credits card: big light balance, a lime dash meter for spend, and an auto top-up switch on a dark tile. */
export function Balance({ title, subtitle, balance, runway, autoTopUp, usage, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction }: BalanceProps) {
  const [on, setOn] = useState(autoTopUp?.enabled ?? false)
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>

      <div {...stylex.props(styles.top)}>
        <p {...stylex.props(styles.big)}>{balance}</p>
        <p {...stylex.props(styles.note)}>{runway}</p>
      </div>

      {usage ? (
        <div {...stylex.props(styles.usage)}>
          <div {...stylex.props(styles.usageTop)}>
            <span {...stylex.props(styles.name)}>{usage.label}</span>
            <span {...stylex.props(styles.num)}>{usage.caption}</span>
          </div>
          <div role="meter" aria-label={usage.label} aria-valuemin={0} aria-valuemax={usage.max} aria-valuenow={usage.value} aria-valuetext={usage.caption}>
            <Dashes pct={(usage.value / (usage.max || 1)) * 100} />
          </div>
        </div>
      ) : null}

      {autoTopUp ? (
        <div {...stylex.props(styles.recharge)}>
          <div {...stylex.props(styles.switchRow)}>
            <span aria-hidden>Auto top-up</span>
            <button type="button" role="switch" aria-label="Auto top-up" aria-checked={on} onClick={() => setOn((v) => !v)} {...stylex.props(styles.track, on && styles.trackOn)}>
              <span {...stylex.props(styles.knob, on && styles.knobOn)} />
            </button>
          </div>
          <p {...stylex.props(styles.note)}>
            {on ? `Adds ${autoTopUp.amount} when credit drops below ${autoTopUp.threshold}.` : `Off. Nothing is added when credit drops below ${autoTopUp.threshold}.`}
          </p>
        </div>
      ) : null}

      {primaryAction || secondaryAction ? (
        <div {...stylex.props(styles.actions)}>
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.btn, styles.solid)}>
              {primaryAction}
            </button>
          ) : null}
          {secondaryAction ? (
            <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.btn, styles.ghost)}>
              {secondaryAction}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

function Dashes({ pct, count = 30 }: { pct: number; count?: number }) {
  const filled = Math.round((Math.max(0, Math.min(100, pct)) / 100) * count)
  return (
    <span aria-hidden {...stylex.props(styles.row)} style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} {...stylex.props(styles.dash, i < filled && styles.dashOn)} />
      ))}
    </span>
  )
}

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    minWidth: 0,
    padding: 22,
    backgroundColor: "#0B0C0D",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#1A1C1E",
    borderRadius: 28,
    color: "#FFFFFF",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#9AA0A6" },
  top: { display: "grid", gap: 6 },
  big: { margin: 0, fontSize: 40, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  note: { margin: 0, fontSize: 12, color: "#9AA0A6" },
  usage: { display: "grid", gap: 7 },
  usageTop: { display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", fontSize: 13 },
  name: { color: "#9AA0A6", minWidth: 0 },
  num: { fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  row: { display: "grid", columnGap: 3, alignItems: "center", width: "100%" },
  dash: { height: 4, borderRadius: 999, backgroundColor: "#2E3134" },
  dashOn: { backgroundColor: "#C3FF00" },
  recharge: { display: "grid", gap: 4, paddingBlock: 14, paddingInline: 16, borderRadius: 20, backgroundColor: "#16181A" },
  switchRow: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, fontSize: 14 },
  track: {
    position: "relative",
    width: 40,
    height: 24,
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "#5E646A",
    cursor: "pointer",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  trackOn: { backgroundColor: "#C3FF00" },
  knob: {
    position: "absolute",
    top: 3,
    left: 3,
    width: 18,
    height: 18,
    borderRadius: 999,
    backgroundColor: "#16181A",
    transitionProperty: "transform",
    transitionDuration: "140ms",
  },
  knobOn: { transform: "translateX(16px)", backgroundColor: "#0B0D0E" },
  actions: { display: "flex", gap: 8, flexWrap: "wrap" },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 42,
    paddingInline: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transform: { default: null, ":active": "scale(.98)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
  },
  solid: { backgroundColor: { default: "#C3FF00", ":hover": "#D4FF4D" }, color: "#0B0D0E" },
  ghost: { backgroundColor: { default: "transparent", ":hover": "#1E2023" }, borderColor: "#2A2D30", color: "#FFFFFF" },
})
