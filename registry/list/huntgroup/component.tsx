"use client"

import { useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

const WARM = [
  ["#F6C870", "#EE8C50"],
  ["#F4D27A", "#EA8DA8"],
  ["#F7B98A", "#E98AA6"],
]
const COOL = [
  ["#9FC0F0", "#BBA8E8"],
  ["#A8E0C8", "#F2E98A"],
  ["#C6B4EE", "#EFA0BA"],
]

/** Splits "12 numbers need…" into the big number and the rest; a value, when given, is the big number. */
function splitLead(item: ListItem) {
  if (item.value) return { lead: item.value, rest: item.title }
  const m = /^(\S*?\d[\d.,%]*)\s+(.*)$/.exec(item.title)
  return m ? { lead: m[1], rest: m[2] } : { lead: null, rest: item.title }
}

/** A sideways row of pastel aura tiles, each with white line art, one big light number and its sentence. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  const track = useRef<HTMLUListElement>(null)
  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const tile = el.querySelector("li")
    el.scrollBy({ left: dir * ((tile?.clientWidth ?? 260) + 14), behavior: "smooth" })
  }
  const [first, ...rest] = title.split(" ")

  return (
    <section aria-label={title} {...stylex.props(styles.wrap)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 {...stylex.props(styles.title)}>
            <span>{first}</span>
            {rest.length ? <span {...stylex.props(styles.titleRest)}> {rest.join(" ")}</span> : null}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        <div {...stylex.props(styles.headSlot)}>
          <span {...stylex.props(styles.count)}>{items.length}</span>
          <span {...stylex.props(styles.arrows)}>
            <button type="button" aria-label="Scroll back" onClick={() => scroll(-1)} {...stylex.props(styles.round)}>
              <HugeiconsIcon icon={ArrowLeft01Icon} size={18} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Scroll forward" onClick={() => scroll(1)} {...stylex.props(styles.round)}>
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </span>
          {action ? (
            <button type="button" onClick={onAction} {...stylex.props(styles.viewAll)}>
              {action}
            </button>
          ) : null}
        </div>
      </header>

      <ul ref={track} {...stylex.props(styles.track)}>
        {items.map((item, i) => {
          const hot = item.tone === "critical" || item.tone === "warning"
          const [a, b] = (hot ? WARM : COOL)[i % 3]
          const { lead, rest: sentence } = splitLead(item)
          return (
            <li
              key={item.id}
              style={{ backgroundImage: `radial-gradient(120% 80% at 20% 0%, rgba(255,255,255,.55), transparent 55%), linear-gradient(165deg, ${a}, ${b})` }}
              {...stylex.props(styles.tile)}
            >
              <span aria-hidden="true" {...stylex.props(styles.art)}>
                <LineArt variant={i} />
              </span>
              <div {...stylex.props(styles.top)}>{item.tone === "critical" ? <span {...stylex.props(styles.tag)}>Urgent</span> : null}</div>
              <div {...stylex.props(styles.body)}>
                <h3 {...stylex.props(styles.itemTitle)}>
                  {lead ? <span {...stylex.props(styles.lead)}>{lead}</span> : null}
                  <span>{sentence}</span>
                </h3>
                <p {...stylex.props(styles.detail)}>{item.meta}</p>
                {item.action ? (
                  <button type="button" onClick={() => onItemAction?.(item.id)} {...stylex.props(styles.action)}>
                    {item.action}
                    <span aria-hidden="true" {...stylex.props(styles.actionDot)}>
                      <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.8} />
                    </span>
                  </button>
                ) : null}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** Thin white line drawings that sit inside the aura tiles. Five variants. */
function LineArt({ variant }: { variant: number }) {
  const v = variant % 5
  return (
    <svg width={132} height={132} viewBox="0 0 120 120" fill="none" stroke="rgba(255,255,255,.9)" strokeWidth="1">
      {v === 0 ? (
        <>
          {[14, 26, 38, 50].map((r) => (
            <ellipse key={r} cx="60" cy="60" rx={r} ry={r * 0.42} />
          ))}
          <circle cx="60" cy="60" r="3" fill="white" />
          <circle cx="98" cy="54" r="2.5" fill="white" />
          <path d="M60 4v112" strokeDasharray="2 4" />
        </>
      ) : null}
      {v === 1 ? (
        <>
          {[20, 32, 44].map((r) => (
            <path key={r} d={`M${60 - r} 78a${r} ${r} 0 0 1 ${r * 2} 0`} />
          ))}
          <path d="M8 78h104" />
          <circle cx="60" cy="34" r="3" fill="white" />
          <circle cx="28" cy="78" r="2.5" fill="white" />
        </>
      ) : null}
      {v === 2 ? (
        <>
          <circle cx="60" cy="60" r="44" />
          <circle cx="60" cy="60" r="22" strokeDasharray="2 3" />
          <path d="M16 60h88M60 16v88" />
          <circle cx="60" cy="60" r="4" fill="white" />
          <circle cx="91" cy="29" r="2.5" fill="white" />
        </>
      ) : null}
      {v === 3 ? (
        <>
          <path d="M14 60c12-26 34-26 46 0s34 26 46 0" />
          <path d="M14 60c12 26 34 26 46 0s34-26 46 0" />
          <circle cx="60" cy="60" r="3" fill="white" />
          <path d="M60 18v20M60 82v20" strokeDasharray="2 4" />
        </>
      ) : null}
      {v === 4 ? (
        <>
          {Array.from({ length: 13 }, (_, i) => {
            const t = (Math.PI * i) / 12
            const f = (n: number) => n.toFixed(2)
            return <path key={i} d={`M${f(60 + Math.cos(t) * 20)} ${f(80 - Math.sin(t) * 20)}L${f(60 + Math.cos(t) * 48)} ${f(80 - Math.sin(t) * 48)}`} />
          })}
          <path d="M8 80h104" />
          <circle cx="60" cy="80" r="4" fill="white" />
        </>
      ) : null}
    </svg>
  )
}

const styles = stylex.create({
  wrap: {
    minWidth: 0,
    padding: { default: 22, [PHONE]: 16 },
    borderRadius: { default: 28, [PHONE]: 22 },
    backgroundColor: "#EDEEEF",
    color: "#151515",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 16, flexWrap: "wrap" },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: { default: 22, [PHONE]: 20 }, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.15 },
  titleRest: { color: "#9A9DA2" },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5F6267" },
  headSlot: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0 },
  count: {
    display: "inline-grid",
    placeItems: "center",
    minWidth: 28,
    height: 28,
    paddingInline: 8,
    boxSizing: "border-box",
    borderRadius: 999,
    backgroundColor: "#151515",
    color: "#EDF25C",
    fontSize: 13,
    fontWeight: 700,
  },
  arrows: { display: { default: "flex", [PHONE]: "none" }, gap: 6 },
  round: {
    display: "inline-grid",
    placeItems: "center",
    width: 40,
    height: 40,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F3F3F4" },
    color: "#151515",
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.94)" },
    transitionProperty: "transform, background-color",
    transitionDuration: "140ms",
  },
  viewAll: {
    minHeight: 40,
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#151515", ":hover": "#2C2C2C" },
    color: "#FFFFFF",
    font: "inherit",
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
  },
  track: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    gap: 14,
    overflowX: "auto",
    scrollSnapType: "x mandatory",
    scrollbarWidth: "none",
    overscrollBehaviorX: "contain",
    paddingBottom: 6,
  },
  tile: {
    position: "relative",
    flexShrink: 0,
    flexBasis: { default: "max(250px, calc((100% - 56px) / 5))", [PHONE]: "78%" },
    minHeight: { default: 300, [PHONE]: 248 },
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    padding: 18,
    borderRadius: 22,
    overflow: "hidden",
    color: "#151515",
    scrollSnapAlign: "start",
  },
  art: { position: "absolute", right: -14, top: 46, opacity: 0.95, pointerEvents: "none" },
  top: { position: "relative", display: "flex", alignItems: "center", gap: 8, minHeight: 28 },
  tag: { paddingBlock: 4, paddingInline: 10, borderRadius: 999, backgroundColor: "#151515", color: "#EDF25C", fontSize: 12, fontWeight: 700 },
  body: { position: "relative", marginTop: "auto", display: "grid", gap: 10, paddingTop: { default: 72, [PHONE]: 36 } },
  itemTitle: { margin: 0, display: "grid", gap: 2, fontSize: 16, fontWeight: 600, lineHeight: 1.25, letterSpacing: "-0.01em" },
  lead: {
    fontSize: { default: 56, [PHONE]: 48 },
    fontWeight: 300,
    letterSpacing: "-0.05em",
    lineHeight: 0.95,
    fontVariantNumeric: "tabular-nums",
    overflowWrap: "anywhere",
  },
  detail: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "rgba(21,21,21,.78)" },
  action: {
    justifySelf: "start",
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    minHeight: 44,
    paddingLeft: 16,
    paddingRight: 6,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "rgba(255,255,255,.82)", ":hover": "#FFFFFF" },
    color: "#151515",
    font: "inherit",
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.97)" },
    transitionProperty: "transform, background-color",
    transitionDuration: "140ms",
  },
  actionDot: { display: "inline-grid", placeItems: "center", width: 32, height: 32, borderRadius: 999, backgroundColor: "#151515", color: "#FFFFFF" },
})
