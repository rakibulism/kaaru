"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon, Settings02Icon } from "@hugeicons/core-free-icons"

import type { BalanceProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const DASHES = 24

/**
 * The one dark card of a warm, light dashboard: a big light amount, the runway in words, the
 * spend cap as a row of pill dashes, the top-up rule as a hairline-split fact strip, and a
 * full-width off-hook red action.
 */
export function Balance({
  title,
  subtitle,
  balance,
  runway,
  runwayDays,
  autoTopUp,
  usage,
  primaryAction,
  secondaryAction,
  onPrimaryAction,
  onSecondaryAction,
}: BalanceProps) {
  const pct = usage ? Math.max(0, Math.min(1, usage.value / usage.max)) : 0
  const on = Math.round(pct * DASHES)
  const hot = pct >= 0.8
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {secondaryAction ? (
          <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.btn, styles.outline, styles.sm)}>
            <HugeiconsIcon icon={Settings02Icon} size={15} strokeWidth={1.6} aria-hidden />
            {secondaryAction}
          </button>
        ) : null}
      </header>

      <div {...stylex.props(styles.hero)}>
        <p {...stylex.props(styles.amount)}>{balance}</p>
        <p {...stylex.props(styles.runway)}>{runway}</p>
      </div>

      {runwayDays ? <Runway value={runwayDays.value} max={runwayDays.max} label={runway} /> : null}

      {usage ? (
        <div {...stylex.props(styles.block)}>
          <div {...stylex.props(styles.blockHead)}>
            <h3 {...stylex.props(styles.h3)}>{usage.label}</h3>
            <p {...stylex.props(styles.share)}>
              <strong {...stylex.props(styles.shareNum)}>{Math.round(pct * 100)}%</strong> · {usage.caption}
            </p>
          </div>
          <div
            role="meter"
            aria-label={usage.label}
            aria-valuemin={0}
            aria-valuemax={usage.max}
            aria-valuenow={usage.value}
            aria-valuetext={usage.caption}
            {...stylex.props(styles.dashes)}
          >
            {Array.from({ length: DASHES }, (_, i) => (
              <span key={i} aria-hidden {...stylex.props(styles.dash, i < on && (hot ? styles.dashHot : styles.dashOn))} />
            ))}
          </div>
        </div>
      ) : null}

      {autoTopUp ? (
        <dl {...stylex.props(styles.facts)}>
          <div {...stylex.props(styles.fact)}>
            <dt {...stylex.props(styles.factKey)}>Auto top-up</dt>
            <dd {...stylex.props(styles.factVal)}>
              <span {...stylex.props(styles.pill, autoTopUp.enabled ? styles.okPill : styles.warnPill)}>
                <span aria-hidden {...stylex.props(styles.dot, autoTopUp.enabled ? styles.ok : styles.warn)} />
                {autoTopUp.enabled ? "On" : "Off"}
              </span>
            </dd>
          </div>
          <div {...stylex.props(styles.fact)}>
            <dt {...stylex.props(styles.factKey)}>Below</dt>
            <dd {...stylex.props(styles.factVal)}>{autoTopUp.threshold}</dd>
          </div>
          <div {...stylex.props(styles.fact)}>
            <dt {...stylex.props(styles.factKey)}>Adds</dt>
            <dd {...stylex.props(styles.factVal)}>{autoTopUp.amount}</dd>
          </div>
        </dl>
      ) : null}

      {primaryAction ? (
        <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.btn, styles.primary, styles.cta)}>
          <HugeiconsIcon icon={Add01Icon} size={17} strokeWidth={1.6} aria-hidden />
          {primaryAction}
        </button>
      ) : null}
    </section>
  )
}

/**
 * The balance projected day by day: one capsule per day, draining toward zero. The last fifth turns
 * red, and the day the money runs out is a red ring. Past the horizon the drain stops at the edge.
 */
function Runway({ value, max, label }: { value: number; max: number; label: string }) {
  const span = Math.max(1, Math.round(max))
  const out = Math.max(0, Math.round(value))
  const stops = out <= span
  const n = (stops ? out : span) + 1
  return (
    <div role="img" aria-label={label} {...stylex.props(styles.chart)}>
      <div {...stylex.props(styles.bars)} style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {Array.from({ length: n }, (_, i) => {
          if (stops && i === out) return <span key={i} {...stylex.props(styles.capsule, styles.stop)} />
          const left = out > 0 ? 1 - i / out : 0
          return (
            <span
              key={i}
              {...stylex.props(styles.capsule, i === 0 ? styles.today : left < 0.2 ? styles.low : styles.future)}
              style={{ height: `${Math.max(8, left * 100)}%` }}
            />
          )
        })}
      </div>
      <div {...stylex.props(styles.axis)}>
        <span>Today</span>
        {stops ? <span {...stylex.props(styles.stopText)}>Runs out · day {out}</span> : <span>Day {span}</span>}
      </div>
    </div>
  )
}

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#141312",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#22211F",
    borderRadius: { default: 28, [PHONE]: 24 },
    color: "#FFFFFF",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 3, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 19, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.2 },
  lede: { margin: 0, fontSize: 13, color: "#A3A09A" },
  hero: { display: "grid", gap: 10 },
  amount: {
    margin: 0,
    fontSize: { default: 56, [PHONE]: 44 },
    fontWeight: 300,
    letterSpacing: "-0.04em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    overflowWrap: "anywhere",
  },
  runway: { margin: 0, fontSize: 14, color: "#A3A09A" },
  chart: { display: "grid", gap: 6 },
  bars: { display: "grid", gridTemplateRows: "92px", alignItems: "end", columnGap: 2 },
  capsule: { justifySelf: "center", width: "min(14px, 60%)", minWidth: 3, borderRadius: 999 },
  today: { backgroundColor: "#FFFFFF" },
  future: { backgroundColor: "#A3A09A", opacity: 0.55 },
  low: { backgroundColor: "#FF6247" },
  stop: { width: 10, minWidth: 10, height: 10, boxSizing: "border-box", borderWidth: 2, borderStyle: "solid", borderColor: "#FF6247" },
  axis: { display: "flex", justifyContent: "space-between", gap: 8, fontSize: 11, color: "#A3A09A", fontVariantNumeric: "tabular-nums" },
  stopText: { color: "#FF6247", fontWeight: 500 },
  block: { display: "grid", gap: 10 },
  blockHead: { display: "grid", gap: 2 },
  h3: { margin: 0, fontSize: 13, fontWeight: 500 },
  share: { margin: 0, fontSize: 12, color: "#A3A09A", fontVariantNumeric: "tabular-nums" },
  shareNum: { color: "#FF6247", fontWeight: 600 },
  dashes: { display: "flex", gap: 4, height: 20 },
  dash: { flexGrow: 1, flexBasis: 0, minWidth: 2, borderRadius: 999, backgroundColor: "#2E2D2A" },
  dashOn: { backgroundColor: "#FFFFFF" },
  dashHot: { backgroundColor: "#FF6247" },
  /* One hairline-split strip: the 1px gaps let the line color through. */
  facts: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 1,
    margin: 0,
    overflow: "hidden",
    borderRadius: 18,
    backgroundColor: "#2E2D2A",
  },
  fact: { display: "grid", gap: 6, alignContent: "start", minWidth: 0, padding: 12, backgroundColor: "#1F1E1C" },
  factKey: { fontSize: 11, lineHeight: 1.3, color: "#A3A09A" },
  factVal: { display: "grid", justifyItems: "start", margin: 0, fontSize: 13, fontVariantNumeric: "tabular-nums" },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 26,
    paddingInline: 10,
    boxSizing: "border-box",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  okPill: { backgroundColor: "#1E2A20", color: "#7FD58F" },
  warnPill: { backgroundColor: "transparent", color: "#FFFFFF", borderWidth: 1, borderStyle: "solid", borderColor: "#2E2D2A" },
  dot: { width: 7, height: 7, flexShrink: 0, boxSizing: "border-box", borderRadius: 999 },
  ok: { backgroundColor: "#7FD58F" },
  warn: { borderWidth: 2, borderStyle: "solid", borderColor: "#FFFFFF", backgroundColor: "transparent" },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
    outlineColor: "#FFFFFF",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  primary: { backgroundColor: { default: "#D4331F", ":hover": "#E8462F" }, color: "#FFFFFF" },
  outline: { backgroundColor: { default: "#1F1E1C", ":hover": "#262522" }, color: "#FFFFFF" },
  sm: { height: { default: 34, [PHONE]: 44 }, paddingInline: 14, fontSize: { default: 13, [PHONE]: 14 } },
  cta: { width: "100%", height: 48, fontSize: 15 },
})
