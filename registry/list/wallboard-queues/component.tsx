"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const SMALL = "@media (max-width: 599px)"
type Tone = NonNullable<ListItem["tone"]>
const TONE_WORD: Record<Tone, string> = { positive: "On target", warning: "Watch", critical: "Over target", neutral: "Info" }
const SHADES = ["#E4E5E5", "#D2D3D3", "#C1C2C2", "#B0B1B1"]
const TONE_COLOR: Record<Tone, string> = { positive: "#1F5C41", warning: "#6E4800", critical: "#A8261A", neutral: "#3A393D" }

/**
 * Stacked gray "tickets" inside a dark card with a green corner tint, darker down the stack,
 * with round notches where two tickets meet. Each ticket is a button.
 */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>
            <span aria-hidden {...stylex.props(styles.square)} />
            {title}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.btn)}>
            {action}
          </button>
        ) : null}
      </header>
      <ul {...stylex.props(styles.stack)}>
        {items.map((it, i) => {
          const tone: Tone = it.tone ?? "neutral"
          return (
            <li key={it.id} {...stylex.props(styles.ticket, styles.shade(SHADES[i % SHADES.length]))}>
              {i > 0 ? (
                <>
                  <span aria-hidden {...stylex.props(styles.notch, styles.n1)} />
                  <span aria-hidden {...stylex.props(styles.notch, styles.n2)} />
                  <span aria-hidden {...stylex.props(styles.notch, styles.n3)} />
                </>
              ) : null}
              <button type="button" onClick={it.action ? () => onItemAction?.(it.id) : onAction} {...stylex.props(styles.hit)}>
                <span {...stylex.props(styles.name)}>
                  <strong {...stylex.props(styles.strong)}>{it.title}</strong>
                  <span {...stylex.props(styles.sub)}>{it.meta}</span>
                </span>
                {it.value ? <span {...stylex.props(styles.fig)}>{it.value}</span> : null}
                <span {...stylex.props(styles.state)}>
                  <span {...stylex.props(styles.badge, styles.color(TONE_COLOR[tone]))}>
                    <span aria-hidden {...stylex.props(styles.dot, tone === "warning" && styles.ring, tone === "critical" && styles.sq)} />
                    <span {...stylex.props(styles.sr)}>{TONE_WORD[tone]}</span>
                  </span>
                  <span {...stylex.props(styles.arrow, !!it.action && styles.arrowLabel)}>
                    {it.action ? <span {...stylex.props(styles.arrowText)}>{it.action}</span> : null}
                    <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.6} aria-hidden />
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#1B1A1D",
    backgroundImage:
      "radial-gradient(120% 70% at 0% 0%, rgba(67,104,87,.95) 0%, rgba(67,104,87,.35) 38%, rgba(27,26,29,0) 70%)",
    borderRadius: 22,
    color: "#FFFFFF",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 4, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, display: "flex", alignItems: "center", gap: 10, fontSize: 16, fontWeight: 400, letterSpacing: "-0.01em" },
  square: { width: 16, height: 16, flexShrink: 0, borderRadius: 5, backgroundColor: "#FF6A00" },
  lede: { margin: 0, fontSize: 13, color: "#A3A3A8", paddingLeft: 26 },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    height: { default: 34, [PHONE]: 44 },
    paddingInline: { default: 14, [PHONE]: 16 },
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.12)",
    borderRadius: 999,
    backgroundColor: { default: "#1B1A1D", ":hover": "#2A292D" },
    color: "#FFFFFF",
    font: "inherit",
    fontSize: { default: 13, [PHONE]: 14 },
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#FF6A00",
    outlineOffset: 3,
  },
  stack: { display: "grid", gap: 6, listStyle: "none", margin: 0, padding: 0 },
  ticket: { position: "relative", display: "flex", borderRadius: 18, color: "#1B1A1D" },
  shade: (c: string) => ({ backgroundColor: c }),
  notch: { position: "absolute", top: -10, width: 14, height: 14, borderRadius: 999, backgroundColor: "#1B1A1D", zIndex: 1, pointerEvents: "none" },
  n1: { left: "24%" },
  n2: { left: "56%" },
  n3: { left: "86%" },
  hit: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) auto auto",
    alignItems: "center",
    gap: 14,
    width: "100%",
    minHeight: 68,
    paddingBlock: 12,
    paddingLeft: 16,
    paddingRight: 10,
    borderWidth: 0,
    borderRadius: 18,
    backgroundColor: "transparent",
    color: "inherit",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    outlineColor: "#FF6A00",
    outlineOffset: 2,
    transform: { default: null, ":active": "scale(.985)" },
    transitionProperty: "transform",
    transitionDuration: "140ms",
  },
  name: { display: "grid", minWidth: 0 },
  strong: { fontWeight: 500, fontSize: 15, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  sub: { fontSize: 12, color: "#3A393D", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  fig: { fontSize: 15, fontWeight: 500, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  state: { display: "flex", alignItems: "center", gap: 8 },
  badge: { display: "inline-flex", alignItems: "center" },
  color: (c: string) => ({ color: c }),
  dot: { width: 8, height: 8, flexShrink: 0, borderRadius: 999, backgroundColor: "currentColor" },
  ring: { backgroundColor: "transparent", borderWidth: 2, borderStyle: "solid", borderColor: "currentColor" },
  sq: { borderRadius: 2 },
  arrow: { display: "inline-grid", placeItems: "center", width: 32, height: 32, borderRadius: 999, backgroundColor: "#FFFFFF", color: "#1B1A1D" },
  // With a row action, the white arrow circle grows into a pill that names it.
  // Phones keep the round arrow; the label stays in the ticket's accessible name.
  arrowLabel: { display: "inline-flex", alignItems: "center", gap: 4, width: { default: "auto", [SMALL]: 32 }, paddingLeft: { default: 12, [SMALL]: 0 }, paddingRight: { default: 8, [SMALL]: 0 }, justifyContent: "center" },
  arrowText: {
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    position: { default: "static", [SMALL]: "absolute" },
    width: { default: "auto", [SMALL]: 1 },
    height: { default: "auto", [SMALL]: 1 },
    overflow: { default: "visible", [SMALL]: "hidden" },
    clipPath: { default: "none", [SMALL]: "inset(50%)" },
  },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
