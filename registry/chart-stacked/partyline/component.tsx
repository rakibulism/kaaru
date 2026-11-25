"use client"

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const H = 200
/** Answered outcomes green and purple, then neutral grays, then warm yellow for what needs attention. */
const FILLS = ["#6ECC64", "#B48CF0", "#D9D6DD", "#8A8790", "#55525A", "#C99A3A", "#F2C14E"]

function niceTicks(max: number) {
  const raw = max / 4
  const mag = 10 ** Math.floor(Math.log10(raw || 1))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((v) => v >= raw) ?? mag * 10
  return [0, 1, 2, 3, 4].map((i) => i * step)
}

/**
 * Stacked bars with rounded tops on a dark card. Mouse: hover shows the numbers in a glass tip.
 * Touch: tap or drag sideways to scrub; the reading stays under the chart after the finger lifts.
 */
export function StackedChart({ title, subtitle, labels, series, unit, total }: StackedChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const [touch, setTouch] = useState(false)
  const barsRef = useRef<HTMLDivElement>(null)
  const scrubbing = useRef(false)
  const fmt = (v: number) => `${Math.round(v).toLocaleString("en-US")}${unit ?? ""}`
  const n = labels.length

  const indexAt = (clientX: number) => {
    const r = barsRef.current?.getBoundingClientRect()
    if (!r) return null
    return Math.max(0, Math.min(n - 1, Math.floor(((clientX - r.left) / r.width) * n)))
  }
  const onDown = (e: ReactPointerEvent) => {
    if (e.pointerType === "mouse") return
    setTouch(true)
    scrubbing.current = true
    setHover(indexAt(e.clientX))
  }
  const onMove = (e: ReactPointerEvent) => {
    if (scrubbing.current) setHover(indexAt(e.clientX))
  }
  const onUp = () => {
    scrubbing.current = false
  }

  const totals = labels.map((_, i) => series.reduce((a, s) => a + (s.values[i] ?? 0), 0))
  const ticks = niceTicks(Math.max(1, ...totals) * 1.1)
  const top = ticks[ticks.length - 1]
  const labelEvery = n > 30 ? 14 : n > 14 ? 4 : n > 8 ? 2 : 1

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {total ? <p {...stylex.props(styles.total)}>{total}</p> : null}
      </header>

      <div {...stylex.props(styles.wrap)}>
        <div {...stylex.props(styles.yAxis)} aria-hidden>
          {ticks
            .slice()
            .reverse()
            .map((t) => (
              <span key={t}>{fmt(t)}</span>
            ))}
        </div>
        <div {...stylex.props(styles.plot)}>
          <div aria-hidden {...stylex.props(styles.grid)}>
            {ticks.map((t) => (
              <span key={t} {...stylex.props(styles.gridLine)} />
            ))}
          </div>
          <div
            ref={barsRef}
            role="list"
            aria-label={title}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            {...stylex.props(styles.bars, n > 30 && styles.barsDense)}
          >
            {labels.map((label, i) => (
              <div role="listitem" key={label} {...stylex.props(styles.col)}>
                <span
                  tabIndex={0}
                  aria-label={`${label}: ${series.map((s) => `${s.label} ${fmt(s.values[i] ?? 0)}`).join(", ")}`}
                  onMouseEnter={() => {
                    setTouch(false)
                    setHover(i)
                  }}
                  onMouseLeave={() => !touch && setHover(null)}
                  onFocus={() => setHover(i)}
                  onBlur={() => !touch && setHover(null)}
                  {...stylex.props(styles.bar, styles.h((totals[i] / top) * 100), hover !== null && hover !== i && styles.dim)}
                >
                  {series.map((s, k) =>
                    (s.values[i] ?? 0) > 0 ? <span key={s.id} {...stylex.props(styles.seg, styles.fill(FILLS[k % FILLS.length]), styles.flex(s.values[i]))} /> : null,
                  )}
                </span>
              </div>
            ))}
          </div>
          {hover !== null ? (
            <div role="status" {...stylex.props(styles.tip, touch ? styles.tipStatic : styles.tipAt(((hover + 0.5) / n) * 100))}>
              <strong {...stylex.props(styles.tipTitle)}>{labels[hover]}</strong>
              {series.map((s, k) => (
                <span key={s.id} {...stylex.props(styles.tipRow)}>
                  <span {...stylex.props(styles.swatch, styles.fill(FILLS[k % FILLS.length]))} />
                  <span {...stylex.props(styles.tipName)}>{s.label}</span>
                  <span>{fmt(s.values[hover] ?? 0)}</span>
                </span>
              ))}
              <span {...stylex.props(styles.tipRow, styles.tipTotal)}>
                <span {...stylex.props(styles.tipName)}>Total</span>
                <span>{fmt(totals[hover])}</span>
              </span>
            </div>
          ) : null}
          <div aria-hidden {...stylex.props(styles.xAxis, touch && hover !== null && styles.xAxisFirst)}>
            {labels.map((label, i) => (
              <span key={label} {...stylex.props(styles.xLabel)}>
                {i % labelEvery === 0 ? label : ""}
              </span>
            ))}
          </div>
        </div>
      </div>

      <ul aria-label="Legend" {...stylex.props(styles.legend)}>
        {series.map((s, k) => (
          <li key={s.id} {...stylex.props(styles.key)}>
            <span {...stylex.props(styles.keySwatch, styles.fill(FILLS[k % FILLS.length]))} />
            {s.label}
          </li>
        ))}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    padding: { default: 24, "@media (max-width: 640px)": 18 },
    backgroundColor: "#141316",
    borderRadius: 28,
    color: "#F5F4F2",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  text: { display: "grid", gap: 4, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#A6A3AB", fontWeight: 300 },
  total: { margin: 0, fontSize: 28, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  wrap: { display: "grid", gridTemplateColumns: "auto 1fr", gap: 8, minWidth: 0 },
  yAxis: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    height: H,
    marginTop: -6,
    marginBottom: 22,
    fontSize: 11,
    color: "#8A8790",
    textAlign: "right",
    fontVariantNumeric: "tabular-nums",
  },
  plot: { position: "relative", minWidth: 0, display: "flex", flexDirection: "column" },
  grid: { position: "absolute", insetInline: 0, top: 0, height: H, display: "flex", flexDirection: "column-reverse", justifyContent: "space-between", pointerEvents: "none" },
  gridLine: { height: 1, backgroundColor: "rgba(255,255,255,.05)" },
  bars: { position: "relative", display: "flex", alignItems: "flex-end", gap: { default: 8, [PHONE]: 4 }, height: H, touchAction: "pan-y" },
  barsDense: { gap: 1 },
  col: { flexGrow: 1, flexBasis: 0, minWidth: 0, height: "100%", display: "flex", alignItems: "flex-end" },
  bar: {
    display: "flex",
    flexDirection: "column-reverse",
    width: "100%",
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    overflow: "hidden",
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: 2,
    transitionProperty: "opacity, height",
    transitionDuration: "220ms",
  },
  h: (pct: number) => ({ height: `${Math.max(pct, 0.5)}%` }),
  dim: { opacity: 0.4 },
  seg: { display: "block", width: "100%", borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "#141316" },
  fill: (c: string) => ({ backgroundColor: c }),
  flex: (v: number) => ({ flexGrow: v, flexBasis: 0 }),
  xAxis: { display: "flex", gap: 1, height: 22, paddingTop: 6, boxSizing: "border-box" },
  xAxisFirst: { order: 2 },
  xLabel: { flexGrow: 1, flexBasis: 0, minWidth: 0, fontSize: 11, color: "#8A8790", whiteSpace: "nowrap", textAlign: "center" },
  tip: {
    position: "absolute",
    top: 8,
    zIndex: 5,
    display: "grid",
    gap: 4,
    boxSizing: "border-box",
    minWidth: 200,
    padding: 12,
    backgroundColor: "rgba(30,29,33,.72)",
    backdropFilter: "blur(20px)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.08)",
    borderRadius: 14,
    fontSize: 12,
    pointerEvents: "none",
    fontVariantNumeric: "tabular-nums",
  },
  tipStatic: { position: "relative", top: 0, left: 0, order: 3, minWidth: 0, marginTop: 10, fontSize: 14 },
  tipAt: (pct: number) => ({ left: `clamp(0px, calc(${pct}% - 100px), calc(100% - 200px))` }),
  tipTitle: { fontSize: 13, fontWeight: 500 },
  tipRow: { display: "flex", alignItems: "center", gap: 6 },
  tipName: { flexGrow: 1, color: "#A6A3AB" },
  tipTotal: { paddingTop: 4, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "rgba(255,255,255,.05)" },
  swatch: { width: 8, height: 8, borderRadius: 2, flexShrink: 0 },
  legend: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 16, rowGap: 8, fontSize: 12, color: "#A6A3AB" },
  key: { display: "inline-flex", alignItems: "center", gap: 6 },
  keySwatch: { width: 10, height: 10, borderRadius: 3 },
})
