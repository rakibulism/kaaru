"use client"

import * as stylex from "@stylexjs/stylex"

import type { VerdictProps } from "../_contract"

const PHONE = "@media (max-width: 767px)"

/**
 * The page's first card: an eyebrow, one firm 19px sentence, a gray line of why, and the one action as
 * a deep blue pill with a quieter underlined text link beside it. Tone never turns red or green: it
 * changes the card's surface the way the look marks state, hatched blue for critical, a light blue
 * wash for warning, an outline for positive and plain white for neutral.
 */
export function Verdict({ eyebrow, headline, body, action, altAction, tone = "neutral", onAction, onAltAction }: VerdictProps) {
  return (
    <section {...stylex.props(styles.box, tones[tone])}>
      <div {...stylex.props(styles.text)}>
        {eyebrow ? <span {...stylex.props(styles.eyebrow)}>{eyebrow}</span> : null}
        <p {...stylex.props(styles.head)}>{headline}</p>
        {body ? <p {...stylex.props(styles.body)}>{body}</p> : null}
      </div>
      {action || altAction ? (
        <div {...stylex.props(styles.actions)}>
          {action ? (
            <button type="button" onClick={onAction} {...stylex.props(styles.focus, styles.primary)}>
              {action}
            </button>
          ) : null}
          {altAction ? (
            <button type="button" onClick={onAltAction} {...stylex.props(styles.focus, styles.link)}>
              {altAction}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

const tones = stylex.create({
  // Hatched soft navy: stuck or past its time.
  critical: {
    backgroundColor: "color-mix(in srgb, #1D518D 5%, #FFFFFF)",
    backgroundImage: "repeating-linear-gradient(135deg, color-mix(in srgb, #1D518D 6%, transparent) 0 1px, transparent 1px 7px)",
    borderColor: "rgba(42, 51, 66, 0.075)",
  },
  // The soft blue wash: needs a look soon.
  warning: { backgroundColor: "#EEF4FD", backgroundImage: "linear-gradient(105deg, #EEF4FD 0%, #E8F0FD 55%, #E1ECFC 100%)", borderColor: "transparent" },
  // A firmer outline on white: in hand.
  positive: { backgroundColor: "#FFFFFF", borderColor: "rgba(42, 51, 66, 0.11)" },
  neutral: { backgroundColor: "#FFFFFF", borderColor: "rgba(42, 51, 66, 0.075)" },
})

const styles = stylex.create({
  box: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: { default: "center", [PHONE]: "stretch" },
    flexDirection: { default: "row", [PHONE]: "column" },
    justifyContent: "space-between",
    gap: { default: 24, [PHONE]: 14 },
    width: "100%",
    paddingBlock: 18,
    paddingInline: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: 16,
    color: "#2A3342",
    fontFamily: "inherit",
  },
  text: { display: "flex", flexDirection: "column", gap: 5, minWidth: 0 },
  eyebrow: { fontSize: 12, fontWeight: 500, lineHeight: 1.3, color: "#6E7480" },
  head: {
    margin: 0,
    fontSize: { default: 19, [PHONE]: 17 },
    fontWeight: 500,
    letterSpacing: "-0.01em",
    lineHeight: 1.3,
    color: "#2A3342",
    textWrap: "balance",
  },
  body: { margin: 0, maxWidth: "78ch", fontSize: 13.5, lineHeight: 1.5, color: "#5E6673", textWrap: "pretty" },
  actions: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: 14, flexShrink: 0 },
  focus: {
    font: "inherit",
    cursor: "pointer",
    outlineColor: "#3284F6",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  primary: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: { default: 32, "@media (pointer: coarse)": 44 },
    paddingInline: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: "#1D518D", ":hover": "#245FA3" },
    backgroundColor: { default: "#1D518D", ":hover": "#245FA3" },
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    transitionProperty: "background-color, border-color",
    transitionDuration: "140ms",
  },
  link: {
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: { default: "#2A3342", ":hover": "#5E6673" },
    fontSize: 13,
    fontWeight: 500,
    textDecoration: "underline",
    textUnderlineOffset: 3,
    textDecorationColor: "rgba(42, 51, 66, 0.11)",
    whiteSpace: "nowrap",
  },
})
