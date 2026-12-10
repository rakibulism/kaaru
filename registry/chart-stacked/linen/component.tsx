"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const MOBILE = "@media (max-width: 767px)"
const COLORS = ["#3284F6", "#B7D3FC", "#DDA991"]
const int = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })

/**
 * A rail of columns, one per period, each split bottom-up into blue, light blue and clay with a
 * one-pixel gap between parts. Pointing at a column or arrowing through quiets the others and names its
 * parts in a small white card above it. Columns sit in a flex row, so the rail mirrors in right-to-left.
 */
export function StackedChart({ title, subtitle, labels, series, unit = "", total }: StackedChartProps) {
  const [hot, setHot] = useState<number | null>(null)
  const n = labels.length
  const sums = labels.map((_, i) => series.reduce((acc, sr) => acc + (sr.values[i] ?? 0), 0))
  const max = Math.max(...sums, 0) || 1
  const every = n > 12 ? Math.ceil(n / 8) : 1
  const pos = hot === null ? 0 : ((hot + 0.5) / n) * 100
  // The card hangs beside the column, on the side with more room.
  const side = pos > 55 ? "before" : "after"

  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.headText)}>
          <h2 {...stylex.props(s.title)}>{title}</h2>
          <p {...stylex.props(s.subtitle)}>{subtitle}</p>
        </div>
        {total ? <p {...stylex.props(s.total)}>{total}</p> : null}
      </header>
      <div {...stylex.props(s.body)}>
        <div
          role="img"
          tabIndex={0}
          aria-label={`${title}. ${labels.map((l, i) => `${l}: ${int.format(sums[i])}${unit}`).join("; ")}. Use the arrow keys to read each period.`}
          onPointerLeave={() => setHot(null)}
          onBlur={() => setHot(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") setHot((v) => Math.min(n - 1, v === null ? 0 : v + 1))
            if (e.key === "ArrowLeft") setHot((v) => Math.max(0, v === null ? n - 1 : v - 1))
            if (e.key === "Home") setHot(0)
            if (e.key === "End") setHot(n - 1)
            if (e.key === "Escape") setHot(null)
          }}
          {...stylex.props(s.plot)}
        >
          <div {...stylex.props(s.cols)}>
            {labels.map((l, i) => (
              <div
                key={l + i}
                onPointerEnter={() => setHot(i)}
                {...stylex.props(s.col, hot !== null && hot !== i && s.colQuiet)}
              >
                {series.map((sr, k) => (
                  <span
                    key={sr.id}
                    {...stylex.props(s.part)}
                    style={{ height: `${((sr.values[i] ?? 0) / max) * 100}%`, backgroundColor: COLORS[k % COLORS.length] }}
                  />
                ))}
              </div>
            ))}
          </div>
          {hot !== null ? (
            <span aria-hidden {...stylex.props(s.pin)} style={{ insetInlineStart: `${pos}%` }}>
              <span {...stylex.props(s.tip, side === "before" ? s.tipBefore : s.tipAfter)}>
                <span {...stylex.props(s.tipHead)}>
                  <span>{labels[hot]}</span>
                  <b {...stylex.props(s.tipValue)}>
                    {int.format(sums[hot])}
                    {unit}
                  </b>
                </span>
                {series.map((sr, k) => (
                  <span key={sr.id} {...stylex.props(s.tipRow)}>
                    <span {...stylex.props(s.swatch)} style={{ backgroundColor: COLORS[k % COLORS.length] }} />
                    <span {...stylex.props(s.tipLabel)}>{sr.label}</span>
                    <b {...stylex.props(s.tipValue)}>
                      {int.format(sr.values[hot] ?? 0)}
                      {unit}
                    </b>
                  </span>
                ))}
              </span>
            </span>
          ) : null}
        </div>
        <div aria-hidden {...stylex.props(s.axis)}>
          {labels.map((l, i) => (
            <span key={l + i} {...stylex.props(s.tick, i % every !== 0 && s.tickHidden, hot === i && s.tickOn)}>
              {l}
            </span>
          ))}
        </div>
        <ul {...stylex.props(s.legend)}>
          {series.map((sr, k) => (
            <li key={sr.id} {...stylex.props(s.key)}>
              <span {...stylex.props(s.swatch)} style={{ backgroundColor: COLORS[k % COLORS.length] }} />
              {sr.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const rise = stylex.keyframes({ "0%": { opacity: 0 }, "100%": { opacity: 1 } })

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
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12, paddingTop: 18, paddingInline: 20 },
  headText: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0, flexGrow: 1, flexBasis: 0 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, color: "#2A3342", letterSpacing: "-0.01em", lineHeight: 1.3 },
  subtitle: { margin: 0, fontSize: 12.5, color: "#6E7480", lineHeight: 1.4 },
  total: { margin: 0, fontSize: 20, fontWeight: 500, color: "#2A3342", letterSpacing: "-0.02em", lineHeight: 1.2, fontVariantNumeric: "tabular-nums" },
  body: { display: "flex", flexDirection: "column", gap: 6, padding: 20, paddingTop: 18, minWidth: 0 },
  plot: {
    position: "relative",
    height: { default: 170, [MOBILE]: 130 },
    paddingTop: 12,
    borderRadius: 6,
    outline: { default: "none", ":focus-visible": "2px solid rgba(29,81,141,0.35)" },
    outlineOffset: 4,
  },
  cols: {
    display: "flex",
    alignItems: "flex-end",
    gap: { default: 6, [MOBILE]: 3 },
    height: "100%",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(42,51,66,0.075)",
  },
  col: {
    flexGrow: 1,
    flexBasis: 0,
    minWidth: 0,
    height: "100%",
    display: "flex",
    flexDirection: "column-reverse",
    gap: 1,
    transitionProperty: "opacity",
    transitionDuration: "160ms",
  },
  colQuiet: { opacity: 0.38 },
  part: { display: "block", flexShrink: 0, borderRadius: "2px 2px 0 0" },
  pin: { position: "absolute", top: 0, width: 0, pointerEvents: "none", zIndex: 2 },
  tip: {
    position: "absolute",
    top: -4,
    display: "grid",
    gap: 4,
    paddingBlock: 8,
    paddingInline: 11,
    width: "max-content",
    maxWidth: 240,
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.11)",
    backgroundColor: "#FFFFFF",
    animationName: { default: rise, "@media (prefers-reduced-motion: reduce)": "none" },
    animationDuration: "140ms",
  },
  tipAfter: { insetInlineStart: 14 },
  tipBefore: { insetInlineEnd: 14 },
  tipHead: { display: "flex", justifyContent: "space-between", gap: 12, fontSize: 12, fontWeight: 600, color: "#2A3342" },
  tipRow: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#5E6673" },
  tipLabel: { flexGrow: 1 },
  tipValue: { fontWeight: 600, color: "#2A3342", fontVariantNumeric: "tabular-nums", marginInlineStart: 10 },
  axis: { display: "flex", gap: { default: 6, [MOBILE]: 3 } },
  tick: { flexGrow: 1, flexBasis: 0, minWidth: 0, overflow: "hidden", textAlign: "center", fontSize: 11, color: "#6E7480", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  tickHidden: { visibility: "hidden" },
  tickOn: { color: "#2A3342", fontWeight: 600 },
  legend: { listStyle: "none", margin: 0, padding: 0, paddingTop: 6, display: "flex", flexWrap: "wrap", gap: 14, fontSize: 12, color: "#5E6673" },
  key: { display: "inline-flex", alignItems: "center", gap: 6 },
  swatch: { display: "block", flexShrink: 0, width: 10, height: 10, borderRadius: 2 },
})
