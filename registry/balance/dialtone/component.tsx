"use client"

import * as stylex from "@stylexjs/stylex"

import type { BalanceProps } from "../_contract"

/** "$1,284.50" → "$" + "1,284" + ".50", so the currency and cents can sit smaller. */
function splitMoney(text: string) {
  const m = text.match(/^([^\d-]*)(-?[\d,]+)(\.\d+)?(.*)$/)
  return m ? { cur: m[1], int: m[2], dec: m[3] ?? "", rest: m[4] } : { cur: "", int: text, dec: "", rest: "" }
}

const INK = "rgba(255,255,255,.92)"

/** A tall amber mesh-gradient tile: title, a white line-art dial, the runway in one sentence, then the big balance. */
export function Balance({ title, subtitle, balance, runway, autoTopUp, usage, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction }: BalanceProps) {
  const { cur, int, dec, rest } = splitMoney(balance)
  const pct = usage ? Math.min(100, Math.max(0, (usage.value / (usage.max || 1)) * 100)) : 0
  return (
    <section aria-label={title} {...stylex.props(styles.tile)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>

      <div {...stylex.props(styles.art)}>
        <svg viewBox="0 0 160 90" aria-hidden="true" {...stylex.props(styles.svg)}>
          <g fill="none" stroke={INK} strokeWidth={1.1}>
            <line x1="10" y1="52" x2="150" y2="44" strokeDasharray="2 3" />
            <line x1="80" y1="8" x2="80" y2="84" strokeDasharray="2 3" />
            {[46, 36, 26, 16].map((rx, i) => (
              <ellipse key={rx} cx="80" cy={48 + i * 1.2} rx={rx + 8} ry={rx / 3 + 3} />
            ))}
          </g>
          <path d="M76 12 L80 4 L84 12 Z" fill={INK} />
          {[
            [10, 52],
            [150, 44],
            [80, 48],
            [80, 84],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={2.2} fill={INK} />
          ))}
        </svg>
      </div>

      <div {...stylex.props(styles.words)}>
        <p {...stylex.props(styles.sentence)}>{runway}</p>
        {autoTopUp ? (
          <p {...stylex.props(styles.rule)}>
            {autoTopUp.enabled ? `Auto top-up adds ${autoTopUp.amount} below ${autoTopUp.threshold}` : "Auto top-up is off"}
          </p>
        ) : null}
      </div>

      {usage ? (
        <div {...stylex.props(styles.usage)}>
          <div
            role="progressbar"
            aria-label={usage.label}
            aria-valuemin={0}
            aria-valuemax={usage.max}
            aria-valuenow={usage.value}
            aria-valuetext={usage.caption}
            {...stylex.props(styles.track)}
          >
            <div {...stylex.props(styles.fill)} style={{ width: `${pct}%` }} />
          </div>
          <p {...stylex.props(styles.caption)}>
            {usage.label} · {usage.caption}
          </p>
        </div>
      ) : null}

      <p {...stylex.props(styles.value)}>
        {cur ? <span {...stylex.props(styles.small)}>{cur}</span> : null}
        {int}
        {dec ? <span {...stylex.props(styles.dec)}>{dec}</span> : null}
        {rest ? <span {...stylex.props(styles.dec)}>{rest}</span> : null}
      </p>

      {primaryAction || secondaryAction ? (
        <div {...stylex.props(styles.actions)}>
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.button, styles.buttonSolid)}>
              {primaryAction}
            </button>
          ) : null}
          {secondaryAction ? (
            <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.button)}>
              {secondaryAction}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

const styles = stylex.create({
  tile: {
    width: "100%",
    maxWidth: 340,
    minHeight: 420,
    boxSizing: "border-box",
    borderRadius: 36,
    padding: 24,
    display: "grid",
    gridTemplateRows: "auto 1fr auto auto auto auto",
    gap: 14,
    color: "#14161a",
    fontFamily: "inherit",
    backgroundImage:
      "radial-gradient(120% 90% at 20% 0%, #d8c3a8 0%, transparent 60%), radial-gradient(120% 80% at 80% 100%, #ead42a 0%, transparent 65%), linear-gradient(180deg, #d6b48e 0%, #dda54f 48%, #e6c936 100%)",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 16, fontWeight: 400 },
  subtitle: { margin: 0, fontSize: 13, fontWeight: 400, color: "rgba(20,22,26,.72)" },
  art: { alignSelf: "center", paddingInline: 4 },
  svg: { width: "100%", height: "auto", display: "block", overflow: "visible" },
  words: { display: "grid", gap: 6 },
  sentence: { margin: 0, fontSize: 20, fontWeight: 300, lineHeight: 1.2, letterSpacing: "-0.01em", textWrap: "balance" },
  rule: { margin: 0, fontSize: 13, color: "rgba(20,22,26,.72)" },
  usage: { display: "grid", gap: 6 },
  track: {
    height: 6,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.28)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.55)",
    overflow: "hidden",
  },
  fill: { height: "100%", borderRadius: 999, backgroundColor: "#14161a" },
  caption: { margin: 0, fontSize: 12, color: "rgba(20,22,26,.72)", fontVariantNumeric: "tabular-nums" },
  value: { margin: 0, fontSize: 52, fontWeight: 300, letterSpacing: "-0.035em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  small: { fontSize: 22, marginRight: 2 },
  dec: { fontSize: 26, color: "rgba(20,22,26,.72)" },
  actions: { display: "flex", flexWrap: "wrap", gap: 8 },
  button: {
    height: 40,
    paddingInline: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.55)",
    backgroundColor: { default: "rgba(255,255,255,.28)", ":hover": "rgba(255,255,255,.45)" },
    backdropFilter: "blur(10px)",
    color: "#14161a",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#14161a",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transitionProperty: "background-color",
    transitionDuration: "160ms",
  },
  buttonSolid: {
    backgroundColor: { default: "#14161a", ":hover": "#2a2e34" },
    borderColor: "#14161a",
    color: "#ffffff",
  },
})
