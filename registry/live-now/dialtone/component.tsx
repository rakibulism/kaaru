"use client"

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Activity01Icon } from "@hugeicons/core-free-icons"
import { curveMonotoneX, line } from "d3-shape"

import type { LiveItem, LiveNowProps } from "../_contract"

/** Mesh gradients for the tiles, picked by tone. */
const GRADIENT: Record<NonNullable<LiveItem["tone"]>, string> = {
  positive:
    "radial-gradient(100% 80% at 0% 0%, #9fb27a 0%, transparent 60%), radial-gradient(120% 90% at 100% 100%, #e3cc2c 0%, transparent 65%), linear-gradient(160deg, #a9b67c 0%, #c8c04a 55%, #e2c62e 100%)",
  neutral:
    "radial-gradient(100% 80% at 0% 0%, #96a9d8 0%, transparent 60%), radial-gradient(120% 90% at 100% 100%, #c2b3dc 0%, transparent 70%), linear-gradient(160deg, #9eacd6 0%, #a4a6d2 50%, #bdb2da 100%)",
  warning:
    "radial-gradient(100% 80% at 0% 0%, #e2b56c 0%, transparent 60%), radial-gradient(120% 90% at 100% 100%, #d99581 0%, transparent 70%), linear-gradient(160deg, #e0b26e 0%, #dca778 50%, #d6977f 100%)",
  critical:
    "radial-gradient(100% 80% at 0% 0%, #eab6bf 0%, transparent 60%), radial-gradient(120% 90% at 100% 100%, #e2668f 0%, transparent 70%), linear-gradient(160deg, #e9b2bc 0%, #e58ba5 50%, #e06e95 100%)",
}
/** Tiles with no tone take these in turn. */
const SPARE = [
  "radial-gradient(100% 80% at 0% 0%, #ec6d4a 0%, transparent 60%), radial-gradient(120% 90% at 100% 100%, #b98fa6 0%, transparent 70%), linear-gradient(160deg, #e7764f 0%, #df9a6b 50%, #c49aa3 100%)",
  "radial-gradient(100% 80% at 0% 0%, #9fcfd0 0%, transparent 60%), radial-gradient(120% 90% at 100% 100%, #b9d77f 0%, transparent 70%), linear-gradient(160deg, #a5cfcc 0%, #abd1a6 50%, #b8d68a 100%)",
]

/** Tracks whether the tile row has more content to either side, to fade those edges. */
function useEdgeFade() {
  const ref = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: false, end: false })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setEdges({ start: el.scrollLeft > 2, end: el.scrollLeft + el.clientWidth < el.scrollWidth - 2 })
    update()
    el.addEventListener("scroll", update, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => {
      el.removeEventListener("scroll", update)
      ro.disconnect()
    }
  }, [])
  const a = edges.start ? "transparent 0, #000 56px" : "#000 0"
  const b = edges.end ? "#000 calc(100% - 72px), transparent 100%" : "#000 100%"
  const m = `linear-gradient(90deg, ${a}, ${b})`
  return { ref, mask: { maskImage: m, WebkitMaskImage: m } as CSSProperties }
}

/** A panel of gradient tiles that scroll sideways, each with a white hairline drawing and a big thin number. */
export function LiveNow({ title, subtitle, items }: LiveNowProps) {
  const { ref, mask } = useEdgeFade()
  let spare = 0
  return (
    <section aria-label={title} {...stylex.props(styles.panel)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <HugeiconsIcon icon={Activity01Icon} size={18} strokeWidth={1.6} aria-hidden="true" />
          {title}
          <span {...stylex.props(styles.count)}>{items.length}</span>
        </h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <div ref={ref} style={mask} tabIndex={0} aria-label={`${title}, scroll sideways for more`} {...stylex.props(styles.row)}>
        {items.map((item, i) => {
          const background = item.tone ? GRADIENT[item.tone] : SPARE[spare++ % SPARE.length]
          return (
            <article key={item.id} style={{ backgroundImage: background }} {...stylex.props(styles.tile)}>
              <h3 {...stylex.props(styles.tileTitle)}>{item.label}</h3>
              <div {...stylex.props(styles.art)}>{item.trend && item.trend.length > 1 ? (
                  <Trace values={item.trend} />
                ) : item.limit && item.limit.max > 0 ? (
                  <LimitArt label={item.label} limit={item.limit} />
                ) : (
                  <Art index={i} />
                )}</div>
              <p {...stylex.props(styles.foot)}>
                <span {...stylex.props(styles.value)}>{item.value}</span>
                {item.unit ? <span {...stylex.props(styles.unit)}>{item.unit}</span> : null}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

const AW = 160
const AH = 90
const INK = "rgba(255,255,255,.92)"

/** The item's recent values as a white hairline over a dashed baseline, a dot on the latest. */
function Trace({ values }: { values: number[] }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const x = (i: number) => 8 + ((AW - 16) * i) / (values.length - 1)
  const y = (v: number) => 70 - ((v - min) / (max - min || 1)) * 50
  const d = line<number>().x((_, i) => x(i)).y(y).curve(curveMonotoneX)(values) ?? ""
  const last = values.length - 1
  return (
    <svg viewBox={`0 0 ${AW} ${AH}`} aria-hidden="true" {...stylex.props(styles.svg)}>
      <line x1="0" y1="70" x2={AW} y2="70" stroke={INK} strokeWidth={1.1} strokeDasharray="2 3" />
      <path d={d} fill="none" stroke={INK} strokeWidth={1.1} />
      <circle cx={x(last)} cy={y(values[last])} r={2.6} fill={INK} />
    </svg>
  )
}

/** Used of a limit as line art: a dashed half arc from 0 to the max, solid up to the value, a dot where it stops. */
function LimitArt({ label, limit }: { label: string; limit: { value: number; max: number } }) {
  const share = Math.max(0, Math.min(1, limit.value / limit.max))
  const cx = 80
  const cy = 72
  const r = 56
  const a = Math.PI * (1 - share)
  const ex = cx + r * Math.cos(a)
  const ey = cy - r * Math.sin(a)
  return (
    <svg viewBox={`0 0 ${AW} ${AH}`} role="img" aria-label={`${label}: ${limit.value} of ${limit.max}`} {...stylex.props(styles.svg)}>
      <g fill="none" stroke={INK} strokeWidth={1.1}>
        <path d={`M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}`} strokeDasharray="2 3" />
        {share > 0 ? <path d={`M${cx - r} ${cy} A${r} ${r} 0 0 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`} /> : null}
        <path d={`M${cx - r + 14} ${cy} A${r - 14} ${r - 14} 0 0 1 ${cx + r - 14} ${cy}`} />
        <line x1="8" y1={cy} x2={AW - 8} y2={cy} strokeDasharray="2 3" />
      </g>
      {dot(cx - r, cy)}
      {dot(cx + r, cy)}
      <circle cx={ex} cy={ey} r={3.2} fill={INK} />
      <text x={cx - r} y={cy + 14} textAnchor="middle" {...stylex.props(styles.artLabel)}>
        0
      </text>
      <text x={cx + r} y={cy + 14} textAnchor="middle" {...stylex.props(styles.artLabel)}>
        {limit.max}
      </text>
    </svg>
  )
}

const dot = (cx: number, cy: number, r = 2.2) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={INK} />

/** Decorative white line drawings for tiles that have no trend. */
const ARTS: (() => ReactNode)[] = [
  () => (
    <>
      <line x1="8" y1="48" x2="152" y2="48" />
      {[[48, 10], [54, 22], [60, 34], [66, 26], [72, 14], [78, 30], [84, 18]].map(([px, h]) => (
        <line key={px} x1={px} y1={48 - h} x2={px + 6} y2={48 + h} />
      ))}
      <circle cx="112" cy="48" r="9" />
      {dot(26, 48)}
      {dot(112, 48)}
      {dot(140, 48)}
    </>
  ),
  () => (
    <>
      {[52, 42, 32, 22].map((r) => (
        <path key={r} d={`M40 70 A${r} ${r} 0 0 1 ${40 + r * 2} 70`} />
      ))}
      <line x1="40" y1="70" x2="150" y2="70" strokeDasharray="2 3" />
      {dot(40, 70)}
      {dot(84, 70)}
      {dot(104, 70)}
      {dot(124, 70)}
      {dot(144, 70)}
    </>
  ),
  () => (
    <>
      <circle cx="80" cy="46" r="26" />
      <circle cx="68" cy="46" r="8" />
      <circle cx="92" cy="46" r="8" />
      <line x1="20" y1="46" x2="140" y2="40" />
      {dot(80, 46)}
      {dot(80, 12)}
      {dot(80, 82)}
      {dot(30, 46)}
      {dot(132, 41)}
    </>
  ),
  () => (
    <>
      {[52, 66, 80, 94, 108].map((cx) => (
        <circle key={cx} cx={cx} cy="46" r="18" />
      ))}
      <line x1="12" y1="46" x2="150" y2="46" strokeDasharray="2 3" />
      {dot(12, 46)}
      {dot(66, 28)}
      {dot(94, 62)}
      {dot(150, 46)}
    </>
  ),
]

function Art({ index }: { index: number }) {
  return (
    <svg viewBox={`0 0 ${AW} ${AH}`} aria-hidden="true" {...stylex.props(styles.svg)}>
      <g fill="none" stroke={INK} strokeWidth={1.1}>
        {ARTS[index % ARTS.length]()}
      </g>
    </svg>
  )
}

const styles = stylex.create({
  panel: {
    backgroundColor: "#e2e5e6",
    borderRadius: 32,
    padding: { default: 24, "@media (max-width: 719px)": 16 },
    display: "grid",
    gap: 18,
    minWidth: 0,
    color: "#0f1114",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, display: "flex", alignItems: "center", gap: 8, fontSize: 18, fontWeight: 400, color: "#0f1114" },
  count: {
    display: "inline-grid",
    placeItems: "center",
    minWidth: 24,
    height: 24,
    paddingInline: 6,
    boxSizing: "border-box",
    borderRadius: 999,
    backgroundColor: "#0f1114",
    color: "#ffffff",
    fontSize: 12,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
  },
  subtitle: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5d6168", paddingLeft: 26 },
  row: {
    display: "flex",
    gap: 14,
    overflowX: "auto",
    scrollSnapType: "x proximity",
    scrollbarWidth: "none",
    paddingBottom: 2,
    borderRadius: 28,
    outlineColor: "#0f1114",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
  },
  tile: {
    flex: "0 0 228px",
    minHeight: 236,
    boxSizing: "border-box",
    scrollSnapAlign: "start",
    borderRadius: 28,
    padding: 18,
    display: "grid",
    gridTemplateRows: "auto 1fr auto",
    gap: 6,
    color: "#14161a",
    margin: 0,
  },
  tileTitle: { margin: 0, fontSize: 17, fontWeight: 400, lineHeight: 1.15, maxWidth: "9ch", minHeight: 40 },
  art: { alignSelf: "center", paddingInline: 6 },
  svg: { width: "100%", height: "auto", display: "block", overflow: "visible" },
  artLabel: { fill: INK, fontSize: 9, fontFamily: "inherit" },
  foot: { margin: 0, display: "flex", alignItems: "baseline", gap: 8 },
  value: { fontSize: 38, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  unit: { fontSize: 12, fontWeight: 400, color: "rgba(20,22,26,.72)" },
})
