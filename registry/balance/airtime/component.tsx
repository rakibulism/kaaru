"use client"

import * as stylex from "@stylexjs/stylex"

import type { BalanceProps } from "../_contract"

const DOTS = 12

/** A grainy lime-to-butter gradient card: the balance in big dot-matrix type, frosted cells for the cap and auto top-up, ink and glass pills. */
export function Balance({ title, subtitle, balance, runway, autoTopUp, usage, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction }: BalanceProps) {
  const lit = usage && usage.max ? Math.round(Math.max(0, Math.min(1, usage.value / usage.max)) * DOTS) : 0
  return (
    <section {...stylex.props(styles.card)}>
      <h2 {...stylex.props(styles.title)}>
        <span>{title}</span>
        <span {...stylex.props(styles.lede)}>{subtitle}</span>
      </h2>
      <div {...stylex.props(styles.hero)}>
        <span {...stylex.props(styles.dots)}>{balance}</span>
        <span {...stylex.props(styles.unit)}>{runway}</span>
      </div>
      {usage || autoTopUp ? (
        <dl {...stylex.props(styles.grid)}>
          {usage ? (
            <div {...stylex.props(styles.cell)}>
              <dt>{usage.label}</dt>
              <dd {...stylex.props(styles.dotsRow)} aria-label={usage.caption}>
                {Array.from({ length: DOTS }, (_, i) => (
                  <span key={i} {...stylex.props(styles.d, i < lit && styles.dOn)} />
                ))}
              </dd>
              <dd {...stylex.props(styles.small)}>{usage.caption}</dd>
            </div>
          ) : null}
          {autoTopUp ? (
            <div {...stylex.props(styles.cell)}>
              <dt>Auto top-up</dt>
              <dd {...stylex.props(styles.state)}>
                <span {...stylex.props(styles.tag, autoTopUp.enabled ? styles.tagLime : styles.tagGlass)}>{autoTopUp.enabled ? "On" : "Off"}</span>
                <span aria-hidden {...stylex.props(styles.track, autoTopUp.enabled && styles.trackOn)}>
                  <span {...stylex.props(styles.knob, autoTopUp.enabled && styles.knobOn)} />
                </span>
              </dd>
              <dd {...stylex.props(styles.small)}>
                {autoTopUp.amount} below {autoTopUp.threshold}
              </dd>
            </div>
          ) : null}
        </dl>
      ) : null}
      {primaryAction || secondaryAction ? (
        <div {...stylex.props(styles.foot)}>
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.pill, styles.ink)}>
              {primaryAction}
            </button>
          ) : null}
          {secondaryAction ? (
            <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.pill, styles.glass)}>
              {secondaryAction}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

const PHONE = "@media (max-width: 560px)"

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 24, [PHONE]: 18 },
    borderRadius: 28,
    backgroundImage:
      "radial-gradient(90% 100% at 0% 100%, #9FD86C 0%, transparent 60%), radial-gradient(80% 100% at 100% 0%, #F7D96B 0%, transparent 60%), linear-gradient(160deg, #E6EB7A, #B9DD78)",
    color: "#141416",
    fontFamily: "inherit",
  },
  title: { display: "flex", flexDirection: "column", margin: 0, fontSize: 22, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.12 },
  lede: { color: "#2E2E33", opacity: 0.7 },
  hero: { display: "flex", alignItems: "flex-end", gap: 12, flexWrap: "wrap", minWidth: 0 },
  dots: {
    fontFamily: '"Doto", ui-monospace, Menlo, monospace',
    fontSize: { default: 56, [PHONE]: 44 },
    fontWeight: 900,
    letterSpacing: "0.02em",
    lineHeight: 0.9,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  unit: { flexBasis: 160, flexGrow: 1, paddingBottom: 6, fontSize: 14, lineHeight: 1.3 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: 10, margin: 0 },
  cell: { display: "grid", gap: 8, padding: 14, borderRadius: 20, backgroundColor: "rgba(255,255,255,.45)", fontSize: 13, minWidth: 0 },
  dotsRow: { display: "flex", gap: 5, flexWrap: "wrap", margin: 0 },
  d: { boxSizing: "border-box", width: 12, height: 12, borderRadius: 999, borderWidth: 1.5, borderStyle: "solid", borderColor: "#141416" },
  dOn: { backgroundColor: "#141416" },
  small: { margin: 0, fontSize: 12, color: "#2E2E33" },
  state: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, margin: 0 },
  tag: { display: "inline-flex", alignItems: "center", height: 24, paddingInline: 10, borderRadius: 999, fontSize: 12, fontWeight: 500 },
  tagLime: { backgroundColor: "#141416", color: "#DDF247" },
  tagGlass: { backgroundColor: "rgba(255,255,255,.55)", color: "#141416" },
  track: { position: "relative", width: 50, height: 30, flexShrink: 0, borderRadius: 999, backgroundColor: "#E8E8EC" },
  trackOn: { backgroundColor: "#141416" },
  knob: {
    position: "absolute",
    top: 3,
    left: 3,
    width: 24,
    height: 24,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    transitionProperty: "transform",
    transitionDuration: "260ms",
    transitionTimingFunction: "cubic-bezier(.32,.72,0,1)",
  },
  knobOn: { transform: "translateX(20px)" },
  foot: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 44,
    paddingInline: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#141416",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(0.97)" },
  },
  ink: { backgroundColor: { default: "#141416", ":hover": "#2E2E33" }, borderColor: "#141416", color: "#FFFFFF", fontWeight: 500 },
  glass: { backgroundColor: { default: "rgba(255,255,255,.4)", ":hover": "rgba(255,255,255,.62)" }, borderColor: "rgba(255,255,255,.6)", color: "#141416" },
})
