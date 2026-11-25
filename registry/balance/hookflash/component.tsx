"use client"

import { useState, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { BalanceProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const START = 150
const SWEEP = 240
const rad = (deg: number) => (deg * Math.PI) / 180

/**
 * A frosted glass score card: a big uppercase title, the balance in the middle of a 240° dial
 * (spend against the cap as a solid ink arc with a flame knob), the runway under it, an auto
 * top-up switch in flame, and a foot with the cap caption and a burnt-black "Add credit" pill.
 */
export function Balance({ title, subtitle, balance, runway, autoTopUp, usage, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction }: BalanceProps) {
  const [auto, setAuto] = useState(autoTopUp?.enabled ?? false)
  const switchLabel = autoTopUp ? `Auto top-up ${autoTopUp.amount} under ${autoTopUp.threshold}` : ""
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>

      {usage ? (
        <Dial value={usage.value} max={usage.max} label={`${usage.label}: ${usage.caption}`}>
          <span {...stylex.props(styles.value)}>{balance}</span>
          <span {...stylex.props(styles.of)}>{usage.label}</span>
        </Dial>
      ) : (
        <p {...stylex.props(styles.value, styles.plain)}>{balance}</p>
      )}
      <p {...stylex.props(styles.runway)}>{runway}</p>

      {autoTopUp ? (
        <div {...stylex.props(styles.switchRow)}>
          <span aria-hidden>{switchLabel}</span>
          <button type="button" role="switch" aria-label={switchLabel} aria-checked={auto} onClick={() => setAuto(!auto)} {...stylex.props(styles.hit)}>
            <span {...stylex.props(styles.track, auto && styles.trackOn)}>
              <span {...stylex.props(styles.knob, auto && styles.knobOn)} />
            </span>
          </button>
        </div>
      ) : null}

      {usage || primaryAction || secondaryAction ? (
        <div {...stylex.props(styles.foot)}>
          {usage ? <p {...stylex.props(styles.cap)}>{usage.caption}</p> : <span />}
          <div {...stylex.props(styles.buttons)}>
            {secondaryAction ? (
              <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.btn, styles.ghost)}>
                {secondaryAction}
              </button>
            ) : null}
            {primaryAction ? (
              <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.btn, styles.solid)}>
                {primaryAction}
                <span aria-hidden {...stylex.props(styles.chip)}>
                  <HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={1.6} />
                </span>
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  )
}

function Dial({ value, max, label, children }: { value: number; max: number; label: string; children: ReactNode }) {
  const w = 200
  const c = w / 2
  const r = 74
  const ring = r + 12
  const pct = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0
  const at = (p: number, radius = r) => {
    const a = rad(START + SWEEP * p)
    return { x: c + radius * Math.cos(a), y: c + radius * Math.sin(a) }
  }
  const arc = (p0: number, p1: number, radius: number) => {
    const a = at(p0, radius)
    const b = at(p1, radius)
    const large = SWEEP * (p1 - p0) > 180 ? 1 : 0
    return `M${a.x.toFixed(2)} ${a.y.toFixed(2)} A${radius} ${radius} 0 ${large} 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`
  }
  const knob = at(pct)
  const h = c + r * Math.sin(rad(30)) + 14
  return (
    <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} {...stylex.props(styles.dial)}>
      <svg viewBox={`0 0 ${w} ${h.toFixed(0)}`} aria-hidden {...stylex.props(styles.svg)}>
        <path d={arc(0, 1, ring)} fill="none" stroke="#1E1214" strokeOpacity={0.32} strokeWidth={1.6} strokeDasharray="0.1 5.2" strokeLinecap="round" />
        <path d={arc(0, 1, r)} fill="none" stroke="rgba(255,255,255,.6)" strokeWidth={2.5} />
        {pct > 0.002 ? <path d={arc(0, pct, r)} fill="none" stroke="#1E1214" strokeWidth={4} strokeLinecap="round" /> : null}
        <circle cx={knob.x} cy={knob.y} r={10} fill="#FF7A3D" stroke="#1E1214" strokeWidth={1.6} />
        <circle cx={knob.x - 2.4} cy={knob.y - 1.6} r={1.3} fill="#1E1214" />
        <circle cx={knob.x + 2.4} cy={knob.y - 1.6} r={1.3} fill="#1E1214" />
      </svg>
      <div {...stylex.props(styles.center)}>{children}</div>
    </div>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    borderRadius: { default: 28, [PHONE]: 24 },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.6)",
    backgroundColor: "rgba(255,255,255,.5)",
    backdropFilter: "blur(28px) saturate(150%)",
    WebkitBackdropFilter: "blur(28px) saturate(150%)",
    color: "#1E1214",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3, minWidth: 0 },
  /* The display title: big, uppercase, heavy and tight (a dot-matrix face in the source). */
  title: { margin: 0, fontSize: { default: 30, [PHONE]: 26 }, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 },
  subtitle: { margin: 0, fontSize: 14, color: "#5E4A4C" },
  dial: { position: "relative", width: "100%", maxWidth: 250, marginInline: "auto" },
  svg: { display: "block", width: "100%", height: "auto", overflow: "visible" },
  center: { position: "absolute", insetInline: 0, top: "34%", display: "grid", justifyItems: "center", gap: 4, textAlign: "center" },
  value: { margin: 0, fontSize: 38, fontWeight: 250, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums", lineHeight: 1 },
  plain: { fontSize: 56 },
  of: { fontSize: 13, color: "#5E4A4C" },
  runway: { margin: 0, marginTop: -8, fontSize: 14, color: "#5E4A4C", textAlign: "center" },
  switchRow: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, fontSize: 14 },
  hit: {
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    minWidth: { default: 40, [PHONE]: 52 },
    minHeight: { default: 24, [PHONE]: 44 },
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    borderRadius: 999,
    cursor: "pointer",
    touchAction: "manipulation",
    outlineColor: "#1E1214",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  track: { position: "relative", display: "block", width: 44, height: 26, borderRadius: 999, backgroundColor: "rgba(30,18,20,.22)", transitionProperty: "background-color", transitionDuration: "160ms" },
  trackOn: { backgroundColor: "#FF7A3D" },
  knob: { position: "absolute", top: 3, left: 3, width: 20, height: 20, borderRadius: 999, backgroundColor: "#FFFFFF", transitionProperty: "transform", transitionDuration: "160ms" },
  knobOn: { transform: "translateX(18px)", backgroundColor: "#1F1315" },
  foot: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    flexWrap: "wrap",
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(90,40,30,.14)",
  },
  cap: { margin: 0, fontSize: 14, color: "#5E4A4C", fontVariantNumeric: "tabular-nums" },
  buttons: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    flexShrink: 0,
    height: { default: 34, [PHONE]: 44 },
    paddingInline: { default: 14, [PHONE]: 16 },
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: { default: 13, [PHONE]: 15 },
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.97)" },
    outlineColor: "#1E1214",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  ghost: { backgroundColor: { default: "transparent", ":hover": "rgba(255,255,255,.55)" }, color: "#1E1214" },
  solid: { paddingRight: 5, backgroundColor: { default: "#1F1315", ":hover": "#3A2326" }, color: "#FFFFFF" },
  chip: { display: "inline-grid", placeItems: "center", width: { default: 26, [PHONE]: 34 }, height: { default: 26, [PHONE]: 34 }, borderRadius: 999, backgroundColor: "#FFFFFF", color: "#1F1315" },
})
