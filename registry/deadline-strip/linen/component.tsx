"use client"

import { useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { DeadlineItem, DeadlineStripProps } from "../_contract"

const MOBILE = "@media (max-width: 767px)"
const REDUCED = "@media (prefers-reduced-motion: reduce)"

/** Widths (percent of the strip) of the overdue and due-soon zones; later takes the rest. */
const PAST_W = 30
const SOON_W = 28

const int = new Intl.NumberFormat("en-US")

/** 9 min, 2 h, 1 h 35 min. */
function dur(min: number) {
  const m = Math.round(Math.abs(min))
  const h = Math.floor(m / 60)
  const r = m % 60
  if (h === 0) return `${r} min`
  return r === 0 ? `${h} h` : `${h} h ${r} min`
}

type Zone = "overdue" | "soon" | "later"

/**
 * A strip of time left: overdue on the start side under a faint hatched wash, a "now" playhead with a
 * small knob, the due-soon zone up to a dashed rule, and later on a square-root scale so a long horizon
 * doesn't crush the next half hour. Every item is a mark at its time left; high priority marks stand
 * taller and the most urgent one is the tallest. Pointing at or arrowing to a mark quiets the rest and
 * names the item in a small card above it.
 */
export function DeadlineStrip({ title, subtitle, items, soonWithinMin, horizonMin, labels, onSelect }: DeadlineStripProps) {
  const [hot, setHot] = useState<string | null>(null)
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const soon = Math.max(1, soonWithinMin)
  const worst = Math.min(0, ...items.map((it) => it.minutesLeft))
  // The overdue zone reaches back to the oldest item, rounded to a quarter hour, and at least the soon window.
  const lo = -Math.max(soon, Math.ceil(-worst / 15) * 15)
  const hi = Math.max(soon * 2, horizonMin)

  const zoneOf = (left: number): Zone => (left <= 0 ? "overdue" : left <= soon ? "soon" : "later")
  const place = (left: number) => {
    if (left <= 0) return PAST_W * (1 - Math.max(lo, left) / lo)
    if (left <= soon) return PAST_W + SOON_W * (left / soon)
    return PAST_W + SOON_W + (100 - PAST_W - SOON_W) * Math.sqrt(Math.min(1, (left - soon) / (hi - soon)))
  }

  const sorted = [...items].sort((a, b) => a.minutesLeft - b.minutesLeft)
  const nextId = sorted[0]?.id
  const count = { overdue: 0, soon: 0, later: 0 }
  for (const it of items) count[zoneOf(it.minutesLeft)] += 1

  const shown = items.find((it) => it.id === hot)
  const shownPos = shown ? place(shown.minutesLeft) : 0
  // Near either end the card hangs inward instead of centering, so it never leaves the strip.
  const align = shownPos < 14 ? "start" : shownPos > 86 ? "end" : "center"

  const time = (it: DeadlineItem) => `${labels[zoneOf(it.minutesLeft)]} · ${dur(it.minutesLeft)}`

  const move = (i: number) => {
    const n = sorted.length
    if (!n) return
    const k = (i + n) % n
    refs.current[k]?.focus()
  }

  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.title)}>{title}</h2>
        <p {...stylex.props(s.subtitle)}>{subtitle}</p>
      </header>

      <div {...stylex.props(s.body)}>
        <div {...stylex.props(s.zones)} style={{ gridTemplateColumns: `${PAST_W}% ${SOON_W}% 1fr` }}>
          {(["overdue", "soon", "later"] as const).map((z) => (
            <span key={z} {...stylex.props(s.zone)}>
              {labels[z]} <b {...stylex.props(s.zoneN)}>{int.format(count[z])}</b>
            </span>
          ))}
        </div>

        <div role="group" aria-label={title} {...stylex.props(s.track)} onPointerLeave={() => setHot(null)}>
          <span aria-hidden {...stylex.props(s.pastWash)} style={{ width: `${PAST_W}%` }} />
          <span aria-hidden {...stylex.props(s.rule)} style={{ insetInlineStart: `${PAST_W + SOON_W}%` }} />
          <span aria-hidden {...stylex.props(s.nowLine)} style={{ insetInlineStart: `${PAST_W}%` }}>
            <span {...stylex.props(s.knob)} />
          </span>

          {sorted.map((it, i) => {
            const zone = zoneOf(it.minutesLeft)
            return (
              <button
                key={it.id}
                ref={(el) => {
                  refs.current[i] = el
                }}
                type="button"
                aria-label={`${it.label}, ${time(it)}, ${it.detail}${it.priority === "high" ? ", high priority" : ""}`}
                tabIndex={i === 0 ? 0 : -1}
                onPointerEnter={() => setHot(it.id)}
                onFocus={() => setHot(it.id)}
                onBlur={() => setHot(null)}
                onClick={() => onSelect?.(it.id)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                    e.preventDefault()
                    move(i + 1)
                  } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                    e.preventDefault()
                    move(i - 1)
                  } else if (e.key === "Home") {
                    e.preventDefault()
                    move(0)
                  } else if (e.key === "End") {
                    e.preventDefault()
                    move(sorted.length - 1)
                  } else if (e.key === "Escape") {
                    setHot(null)
                  }
                }}
                {...stylex.props(s.hit, onSelect ? s.hitLink : null)}
                style={{ insetInlineStart: `${place(it.minutesLeft)}%` }}
              >
                <span
                  {...stylex.props(
                    s.tick,
                    zone === "overdue" ? s.tickPast : zone === "soon" ? s.tickSoon : s.tickLater,
                    it.priority === "high" && s.tickPriority,
                    it.id === nextId && s.tickNext,
                    hot !== null && hot !== it.id && s.tickQuiet,
                    hot === it.id && s.tickHot,
                  )}
                  style={{ animationDelay: `${120 + i * 28}ms` }}
                />
              </button>
            )
          })}

          {shown ? (
            <span aria-hidden {...stylex.props(s.pin, s.pinCard)} style={{ insetInlineStart: `${shownPos}%` }}>
              <span {...stylex.props(s.tip, align === "start" ? s.tipStart : align === "end" ? s.tipEnd : s.tipMid)}>
                <span {...stylex.props(s.tipLabel)}>{shown.label}</span>
                <span {...stylex.props(s.tipMeta)}>{shown.detail}</span>
                <span {...stylex.props(s.tipMeta)}>
                  <b {...stylex.props(s.tipTime)}>{time(shown)}</b>
                </span>
              </span>
            </span>
          ) : null}
        </div>

        <div aria-hidden {...stylex.props(s.scale)}>
          <span {...stylex.props(s.mark, s.markStart)} style={{ insetInlineStart: 0 }}>
            −{dur(lo)}
          </span>
          <span {...stylex.props(s.pin)} style={{ insetInlineStart: `${PAST_W}%` }}>
            <span {...stylex.props(s.mark, s.markStatic, s.markNow)}>{labels.now}</span>
          </span>
          <span {...stylex.props(s.pin)} style={{ insetInlineStart: `${PAST_W + SOON_W}%` }}>
            <span {...stylex.props(s.mark, s.markStatic)}>+{dur(soon)}</span>
          </span>
          <span {...stylex.props(s.mark)} style={{ insetInlineEnd: 0 }}>
            +{dur(hi)}
          </span>
        </div>
      </div>
    </section>
  )
}

const grow = stylex.keyframes({ "0%": { transform: "scaleY(0)" }, "100%": { transform: "scaleY(1)" } })
const rise = stylex.keyframes({ "0%": { opacity: 0, transform: "translateY(4px)" }, "100%": { opacity: 1, transform: "translateY(0)" } })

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
  body: { display: "grid", gap: 6, padding: 20, paddingTop: 18 },
  zones: { display: "grid", alignItems: "end", fontSize: 12.5, color: "#5E6673", lineHeight: 1.3 },
  zone: {
    paddingInlineStart: { default: 10, [MOBILE]: 4 },
    paddingInlineEnd: 6,
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: { default: "nowrap", [MOBILE]: "normal" },
  },
  zoneN: { fontWeight: 600, color: "#2A3342", fontVariantNumeric: "tabular-nums" },
  track: {
    position: "relative",
    height: 64,
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: "rgba(42,51,66,0.075)",
  },
  // Overdue time is owed time: a faint blue wash with fine hatching, like a debt column in a ledger.
  pastWash: {
    position: "absolute",
    insetBlock: 0,
    insetInlineStart: 0,
    borderStartStartRadius: 10,
    backgroundColor: "rgba(29,81,141,0.06)",
    backgroundImage: "repeating-linear-gradient(135deg, rgba(29,81,141,0.09) 0 1px, transparent 1px 7px)",
  },
  rule: {
    position: "absolute",
    insetBlock: 0,
    width: 0,
    borderInlineStartWidth: 1,
    borderInlineStartStyle: "dashed",
    borderInlineStartColor: "rgba(42,51,66,0.11)",
  },
  // Now is a playhead: a soft blue line with a still knob on top.
  nowLine: {
    position: "absolute",
    top: 4,
    bottom: -4,
    width: 2,
    marginInlineStart: -1,
    borderRadius: 2,
    backgroundColor: "rgba(29,81,141,0.45)",
    zIndex: 1,
  },
  knob: {
    position: "absolute",
    top: -7,
    insetInlineStart: -5,
    width: 8,
    height: 8,
    borderRadius: "50%",
    backgroundColor: "#1D518D",
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    boxSizing: "content-box",
  },
  // A 12px-wide invisible button around each 3px mark, so it is easy to point at.
  hit: {
    position: "absolute",
    bottom: 0,
    height: 56,
    width: 12,
    marginInlineStart: -6,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    cursor: "default",
    zIndex: 2,
    borderRadius: 4,
    outline: { default: "none", ":focus-visible": "2px solid rgba(29,81,141,0.35)" },
    outlineOffset: 2,
  },
  hitLink: { cursor: "pointer" },
  tick: {
    display: "block",
    width: 3,
    height: 22,
    borderStartStartRadius: 3,
    borderStartEndRadius: 3,
    transformOrigin: "bottom",
    animationName: { default: grow, [REDUCED]: "none" },
    animationDuration: "520ms",
    animationFillMode: "backwards",
    animationTimingFunction: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    transitionProperty: "opacity, background-color",
    transitionDuration: "160ms",
  },
  tickPast: { backgroundColor: "#1D518D" },
  tickSoon: { backgroundColor: "#B7D3FC" },
  tickLater: { backgroundColor: "#6E7480", opacity: 0.4 },
  // High priority stands taller; the most urgent item is the tallest and solid.
  tickPriority: { height: 36 },
  tickNext: { width: 5, height: 52, opacity: 1 },
  tickQuiet: { opacity: 0.22 },
  tickHot: { backgroundColor: "#1D518D", opacity: 1 },
  // A zero-width anchor that centers its child on a point, in either reading direction.
  pin: { position: "absolute", top: 0, width: 0, display: "flex", justifyContent: "center" },
  pinCard: { top: "auto", bottom: "calc(100% + 10px)", pointerEvents: "none", zIndex: 3 },
  tip: {
    position: "absolute",
    bottom: 0,
    display: "grid",
    gap: 2,
    paddingBlock: 8,
    paddingInline: 11,
    width: "max-content",
    maxWidth: 260,
    boxSizing: "border-box",
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.11)",
    animationName: { default: rise, [REDUCED]: "none" },
    animationDuration: "140ms",
  },
  tipMid: { position: "static", flexShrink: 0 },
  tipStart: { insetInlineStart: -8 },
  tipEnd: { insetInlineEnd: -8 },
  tipLabel: { fontSize: 13, fontWeight: 600, color: "#2A3342", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  tipMeta: { fontSize: 12, color: "#5E6673", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  tipTime: { fontWeight: 600, color: "#2A3342", fontVariantNumeric: "tabular-nums" },
  scale: { position: "relative", height: 16, marginTop: 2, fontSize: 11.5, color: "#6E7480", fontVariantNumeric: "tabular-nums" },
  mark: { position: "absolute", top: 0, whiteSpace: "nowrap" },
  markStatic: { position: "static" },
  markNow: { fontWeight: 600, color: "#2A3342" },
  // On a phone the start label would run into Now; the washed zone already says overdue.
  markStart: { display: { default: "block", [MOBILE]: "none" } },
})
