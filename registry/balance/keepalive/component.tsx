"use client"

import * as stylex from "@stylexjs/stylex"

import type { BalanceProps } from "../_contract"

/** The black account card: the figure in a raised tile, top-up rules beside it, spend as a warm capacity bar. */
export function Balance({ title, subtitle, balance, runway, autoTopUp, usage, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction }: BalanceProps) {
  const pct = usage ? Math.max(0, Math.min(100, (usage.value / usage.max) * 100)) : 0
  const hot = pct >= 80
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>

      <dl {...stylex.props(styles.grid)}>
        <div {...stylex.props(styles.tile, styles.main)}>
          <dt {...stylex.props(styles.sr)}>{title}</dt>
          <dd {...stylex.props(styles.big)}>{balance}</dd>
          <dd {...stylex.props(styles.detail)}>{runway}</dd>
        </div>
        {autoTopUp ? (
          <div {...stylex.props(styles.tile)}>
            <dt {...stylex.props(styles.label)}>Auto top-up</dt>
            <dd {...stylex.props(styles.state, autoTopUp.enabled ? styles.on : styles.off)}>
              <span aria-hidden {...stylex.props(styles.dot, autoTopUp.enabled ? styles.dotOn : styles.dotOff)} />
              {autoTopUp.enabled ? "On" : "Off"}
            </dd>
            <dd {...stylex.props(styles.detail)}>
              Adds {autoTopUp.amount} below {autoTopUp.threshold}
            </dd>
          </div>
        ) : null}
      </dl>

      {usage ? (
        <div {...stylex.props(styles.pool)}>
          <div {...stylex.props(styles.poolHead)}>
            <span {...stylex.props(styles.poolName)}>{usage.label}</span>
            <span {...stylex.props(styles.poolNum)}>{pct.toFixed(0)}%</span>
          </div>
          <div role="meter" aria-label={usage.label} aria-valuemin={0} aria-valuemax={usage.max} aria-valuenow={usage.value} aria-valuetext={usage.caption} {...stylex.props(styles.track)}>
            <span {...stylex.props(styles.bar, styles.w(`${pct}%`, pct > 0 ? `${(100 / pct) * 100}% 100%` : "100% 100%"))} />
            <span aria-hidden {...stylex.props(styles.mark)} />
          </div>
          <p {...stylex.props(styles.poolFoot)}>
            {hot ? <span {...stylex.props(styles.hot)}>{pct.toFixed(0)}% used</span> : null}
            {usage.caption}
          </p>
        </div>
      ) : null}

      {primaryAction || secondaryAction ? (
        <div {...stylex.props(styles.actions)}>
          {secondaryAction ? (
            <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.btn, styles.ghost)}>
              {secondaryAction}
            </button>
          ) : null}
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.btn, styles.accent)}>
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
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, "@media (max-width: 480px)": 18 },
    borderRadius: 28,
    backgroundColor: "#1A1A1C",
    color: "#FFFFFF",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 3 },
  title: { margin: 0, fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#B5B5B6" },
  grid: { display: "flex", flexWrap: "wrap", gap: 8, margin: 0 },
  tile: { flex: "1 1 150px", display: "grid", alignContent: "start", gap: 4, padding: 14, borderRadius: 16, backgroundColor: "#262628", minWidth: 0 },
  main: { flex: "2 1 220px" },
  label: { fontSize: 12, color: "#B5B5B6" },
  big: { margin: 0, fontSize: { default: 44, "@media (max-width: 480px)": 36 }, fontWeight: 300, letterSpacing: "-0.05em", lineHeight: 1, fontVariantNumeric: "tabular-nums", overflowWrap: "anywhere" },
  detail: { margin: 0, fontSize: 12, color: "#B5B5B6" },
  state: { display: "inline-flex", alignItems: "center", gap: 7, margin: 0, fontSize: 22, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.2 },
  on: { color: "#FFFFFF" },
  off: { color: "#B5B5B6" },
  dot: { width: 8, height: 8, borderRadius: 999 },
  dotOn: { backgroundColor: "#DCFF44" },
  dotOff: { backgroundColor: "#E9675A" },
  pool: { display: "grid", gap: 7 },
  poolHead: { display: "flex", justifyContent: "space-between", gap: 8, fontSize: 14 },
  poolName: { fontWeight: 500 },
  poolNum: { color: "#B5B5B6", fontVariantNumeric: "tabular-nums" },
  track: { position: "relative", height: 10, borderRadius: 999, backgroundColor: "#262628", overflow: "hidden" },
  bar: { position: "absolute", insetBlock: 0, left: 0, borderRadius: 999, backgroundImage: "linear-gradient(90deg, #FDD63E, #FBA94C 60%, #E9675A)", backgroundRepeat: "no-repeat" },
  w: (w: string, size: string) => ({ width: w, backgroundSize: size }),
  mark: { position: "absolute", insetBlock: 0, left: "80%", width: 2, backgroundColor: "#1A1A1C" },
  poolFoot: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", margin: 0, fontSize: 12, color: "#B5B5B6" },
  hot: { display: "inline-flex", alignItems: "center", height: 22, paddingInline: 8, borderRadius: 999, backgroundColor: "#FBA94C", color: "#111111", fontWeight: 600 },
  actions: { display: "flex", justifyContent: "flex-end", gap: 8, flexWrap: "wrap" },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 44,
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 15,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  accent: { backgroundColor: { default: "#DCFF44", ":hover": "#CFF22F" }, color: "#111111" },
  ghost: { backgroundColor: { default: "#262628", ":hover": "#333336" }, color: "#FFFFFF" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
