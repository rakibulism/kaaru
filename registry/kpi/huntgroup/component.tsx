import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Analytics01Icon } from "@hugeicons/core-free-icons"

import type { KpiProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** "94.2" + "%" → "94" and ".2%": everything from the decimal point on drops to half size and goes muted. */
function split(text: string) {
  const m = /^([^.%]*?)([.%].*)?$/.exec(text)
  return { main: m?.[1] ?? text, tail: m?.[2] ?? "" }
}

/** White tile: an outlined icon circle, the label, a thin 44px figure with a soft tail, a tinted change pill and a bar trace. */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  const text = `${value}${unit ?? ""}`
  const { main, tail } = split(text)
  const good = delta === 0 ? null : delta > 0 === upIsGood
  const change = `${delta > 0 ? "+" : delta < 0 ? "−" : "±"}${Math.abs(delta).toFixed(1)}%`
  return (
    <section {...stylex.props(styles.tile)}>
      <div {...stylex.props(styles.top)}>
        <span aria-hidden="true" {...stylex.props(styles.circle)}>
          <HugeiconsIcon icon={Analytics01Icon} size={17} strokeWidth={1.6} />
        </span>
      </div>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.label)}>{label}</h2>
        <p {...stylex.props(styles.comparison)}>{comparison}</p>
      </header>
      <div {...stylex.props(styles.foot)}>
        <span {...stylex.props(styles.num)}>
          <span role="img" aria-label={text} {...stylex.props(styles.fig)}>
            <span aria-hidden="true">{main}</span>
            {tail ? (
              <span aria-hidden="true" {...stylex.props(styles.figTail)}>
                {tail}
              </span>
            ) : null}
          </span>
          <span {...stylex.props(styles.delta, good === true && styles.deltaGood, good === false && styles.deltaBad)}>
            <span aria-hidden="true">{delta > 0 ? "↑" : delta < 0 ? "↓" : "·"}</span>
            {change}
            <span {...stylex.props(styles.sr)}>
              {" "}
              {comparison}, {good === null ? "no change" : good ? "better" : "worse"}
            </span>
          </span>
        </span>
        {trend && trend.length > 1 ? <Bars values={trend.slice(-14)} /> : null}
      </div>
    </section>
  )
}

/** The recent values as thin rounded purple bars, the way the tiles trace a share over time. */
function Bars({ values }: { values: number[] }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const h = (v: number) => Math.max(3, 3 + ((v - min) / (max - min || 1)) * 23)
  const w = values.length * 8 - 5
  return (
    <svg width={w} height="28" viewBox={`0 0 ${w} 28`} aria-hidden="true" {...stylex.props(styles.mini)}>
      {values.map((v, i) => (
        <rect key={i} x={i * 8} y={28 - h(v)} width="3" height={h(v)} rx="1.5" fill="#8F6BD6" />
      ))}
    </svg>
  )
}

const styles = stylex.create({
  tile: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    minHeight: { default: 188, [PHONE]: 170 },
    minWidth: 0,
    boxSizing: "border-box",
    padding: { default: 18, [PHONE]: 14 },
    borderRadius: 22,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E1E2E4",
    backgroundColor: "#FFFFFF",
    color: "#151515",
    fontFamily: "inherit",
  },
  top: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  circle: {
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    width: 36,
    height: 36,
    boxSizing: "border-box",
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E1E2E4",
    color: "#151515",
  },
  head: { display: "grid", gap: 2 },
  label: { margin: 0, fontSize: { default: 15, [PHONE]: 14 }, fontWeight: 600, letterSpacing: "-0.01em" },
  comparison: { margin: 0, fontSize: 12, color: "#5F6267" },
  foot: { marginTop: "auto", display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  num: { display: "grid", gap: 8, justifyItems: "start" },
  fig: {
    display: "inline-flex",
    alignItems: "baseline",
    fontSize: 44,
    fontWeight: 300,
    letterSpacing: "-0.04em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  figTail: { fontSize: "0.5em", color: "#5F6267", letterSpacing: "-0.01em", marginLeft: "0.04em" },
  delta: {
    display: "inline-flex",
    alignItems: "center",
    gap: 3,
    paddingBlock: 3,
    paddingInline: 8,
    borderRadius: 999,
    backgroundColor: "#F3F3F4",
    color: "#5F6267",
    fontSize: 12,
    fontWeight: 600,
    whiteSpace: "nowrap",
  },
  deltaGood: { backgroundColor: "#E1F2E5", color: "#2E8A47" },
  deltaBad: { backgroundColor: "#FBE3DE", color: "#D3402A" },
  mini: { display: "block", flexShrink: 0 },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
