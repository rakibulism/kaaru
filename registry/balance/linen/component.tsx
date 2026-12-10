"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { PlusSignIcon } from "@hugeicons/core-free-icons"

import type { BalanceProps } from "../_contract"

/** A thin progress bar in blue. */
function Bar({ value, max, label }: { value: number; max: number; label: string }) {
  const pct = Math.max(0, Math.min(1, value / (max || 1))) * 100
  return (
    <span role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} {...stylex.props(s.track)}>
      <span {...stylex.props(s.fill)} style={{ width: `${pct}%` }} />
    </span>
  )
}

/**
 * The balance as the card's figure, what it means in one sentence, and the runway as a thin bar. Top-up
 * rules sit as label and value rows on hairlines; spend against the cap is a second bar. One deep-blue pill
 * for the recommended action, an underlined text link for the alternative.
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
  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.title)}>{title}</h2>
        <p {...stylex.props(s.subtitle)}>{subtitle}</p>
      </header>
      <div {...stylex.props(s.body)}>
        <div {...stylex.props(s.figure)}>
          <span {...stylex.props(s.value)}>{balance}</span>
          <span {...stylex.props(s.runway)}>{runway}</span>
          {runwayDays ? (
            <span {...stylex.props(s.barRow)}>
              <Bar value={runwayDays.value} max={runwayDays.max} label={`${runwayDays.value} of ${runwayDays.max} days`} />
              <span {...stylex.props(s.barNote)}>
                {runwayDays.value} of {runwayDays.max} days
              </span>
            </span>
          ) : null}
        </div>

        {autoTopUp || usage ? (
          <dl {...stylex.props(s.facts)}>
            {autoTopUp ? (
              <>
                <div {...stylex.props(s.fact)}>
                  <dt {...stylex.props(s.factLabel)}>Auto top-up</dt>
                  <dd {...stylex.props(s.factValue)}>
                    <span {...stylex.props(s.chip, autoTopUp.enabled ? s.chipOn : s.chipOff)}>{autoTopUp.enabled ? "On" : "Off"}</span>
                  </dd>
                </div>
                <div {...stylex.props(s.fact)}>
                  <dt {...stylex.props(s.factLabel)}>When below</dt>
                  <dd {...stylex.props(s.factValue)}>{autoTopUp.threshold}</dd>
                </div>
                <div {...stylex.props(s.fact)}>
                  <dt {...stylex.props(s.factLabel)}>Adds</dt>
                  <dd {...stylex.props(s.factValue)}>{autoTopUp.amount}</dd>
                </div>
              </>
            ) : null}
            {usage ? (
              <div {...stylex.props(s.fact, s.factUsage)}>
                <dt {...stylex.props(s.factLabel)}>{usage.label}</dt>
                <dd {...stylex.props(s.usageBody)}>
                  <Bar value={usage.value} max={usage.max} label={usage.caption} />
                  <span {...stylex.props(s.barNote)}>{usage.caption}</span>
                </dd>
              </div>
            ) : null}
          </dl>
        ) : null}
      </div>

      {primaryAction || secondaryAction ? (
        <footer {...stylex.props(s.foot)}>
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(s.primary)}>
              <HugeiconsIcon icon={PlusSignIcon} size={15} strokeWidth={1.6} color="currentColor" aria-hidden />
              {primaryAction}
            </button>
          ) : null}
          {secondaryAction ? (
            <button type="button" onClick={onSecondaryAction} {...stylex.props(s.text)}>
              {secondaryAction}
            </button>
          ) : null}
        </footer>
      ) : null}
    </section>
  )
}

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    boxSizing: "border-box",
    minWidth: 0,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.075)",
    backgroundColor: "#FFFFFF",
    color: "#2A3342",
    fontFamily: "inherit",
  },
  head: { display: "flex", flexDirection: "column", gap: 2, paddingTop: 18, paddingInline: 20 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, color: "#2A3342", letterSpacing: "-0.01em", lineHeight: 1.3 },
  subtitle: { margin: 0, fontSize: 12.5, color: "#6E7480", lineHeight: 1.4 },
  body: { display: "flex", flexDirection: "column", gap: 14, padding: 20, paddingTop: 14, flexGrow: 1 },
  figure: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    paddingBlock: 14,
    paddingInline: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.075)",
    backgroundColor: "#FFFFFF",
  },
  value: { fontSize: { default: 32, "@media (max-width: 767px)": 28 }, fontWeight: 500, letterSpacing: "-0.025em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums", color: "#2A3342" },
  runway: { fontSize: 13, color: "#5E6673", lineHeight: 1.45, textWrap: "pretty" },
  barRow: { display: "flex", flexDirection: "column", gap: 5, marginTop: 4 },
  barNote: { fontSize: 11.5, color: "#6E7480", fontVariantNumeric: "tabular-nums" },
  track: { position: "relative", display: "block", height: 6, borderRadius: 999, backgroundColor: "#EFEFF1", minWidth: 40 },
  fill: { position: "absolute", insetBlock: 0, insetInlineStart: 0, borderRadius: 999, backgroundColor: "#3284F6" },
  facts: { margin: 0, display: "flex", flexDirection: "column" },
  fact: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 12,
    paddingBlock: 8,
    borderBottomWidth: { default: 1, ":last-child": 0 },
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(42,51,66,0.04)",
  },
  factUsage: { flexDirection: "column", alignItems: "stretch", gap: 6, paddingTop: 12 },
  usageBody: { margin: 0, display: "flex", flexDirection: "column", gap: 5 },
  factLabel: { fontSize: 12.5, fontWeight: 500, color: "#5E6673", lineHeight: 1.3 },
  factValue: { margin: 0, fontSize: 13, fontWeight: 500, textAlign: "end", fontVariantNumeric: "tabular-nums", minWidth: 0 },
  chip: { display: "inline-block", paddingBlock: 3, paddingInline: 8, borderRadius: 7, fontSize: 12, lineHeight: 1.35, whiteSpace: "nowrap" },
  chipOn: { backgroundColor: "#EAF2FE", color: "#2A3342", fontWeight: 500 },
  chipOff: {
    color: "#2A3342",
    fontWeight: 600,
    backgroundColor: "rgba(29,81,141,0.07)",
    backgroundImage: "repeating-linear-gradient(135deg, rgba(29,81,141,0.12) 0 1px, transparent 1px 6px)",
  },
  foot: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 14,
    paddingInline: 20,
    paddingBlock: 14,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(42,51,66,0.04)",
  },
  primary: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: { default: 32, "@media (pointer: coarse)": 44 },
    paddingInline: 14,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#1D518D", ":hover": "#245FA3" },
    color: "#FFFFFF",
    fontFamily: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
    outline: { default: "none", ":focus-visible": "2px solid rgba(29,81,141,0.35)" },
    outlineOffset: 2,
  },
  text: {
    padding: 0,
    minHeight: { default: 0, "@media (pointer: coarse)": 44 },
    borderWidth: 0,
    backgroundColor: "transparent",
    color: { default: "#2A3342", ":hover": "#5E6673" },
    fontFamily: "inherit",
    fontSize: 13,
    fontWeight: 500,
    textDecoration: "underline",
    textUnderlineOffset: 3,
    textDecorationColor: "rgba(42,51,66,0.11)",
    whiteSpace: "nowrap",
    cursor: "pointer",
    borderRadius: 4,
    outline: { default: "none", ":focus-visible": "2px solid rgba(29,81,141,0.35)" },
    outlineOffset: 2,
  },
})
