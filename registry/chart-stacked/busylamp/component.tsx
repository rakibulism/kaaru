"use client"

import { useState, type KeyboardEvent, type PointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { StackedChartProps } from "../_contract"

const COLORS = ["#0062B8", "#D9603E", "#A8860E"]
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })
const int = new Intl.NumberFormat("en-US")

function niceMax(v: number) {
  const p = 10 ** Math.floor(Math.log10(v))
  const n = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((m) => m * p >= v) ?? 10
  return n * p
}

/** Stacked capsule columns: each part a rounded pill, legend chips toggle a series, an ink tooltip on scrub. */
export function StackedChart({ title, subtitle, labels, series, unit, total }: StackedChartProps) {
  const [hidden, setHidden] = useState<string[]>([])
  const [sel, setSel] = useState<number | null>(null)
  const n = labels.length
  const visible = series.map((s, i) => ({ ...s, color: COLORS[i % COLORS.length] })).filter((s) => !hidden.includes(s.id))
  const totals = labels.map((_, i) => visible.reduce((a, s) => a + (s.values[i] ?? 0), 0))
  const nice = niceMax(Math.max(1, ...totals))
  const ticks = [nice, nice / 2, 0]
  const fmt = (v: number) => `${int.format(v)}${unit ?? ""}`

  const toggle = (id: string) =>
    setHidden((h) => (h.includes(id) ? h.filter((x) => x !== id) : h.length >= series.length - 1 ? h : [...h, id]))
  const pick = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setSel(Math.max(0, Math.min(n - 1, Math.floor(((e.clientX - r.left) / r.width) * n))))
  }
  const keys = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") (e.preventDefault(), setSel((i) => (i === null ? 0 : Math.min(n - 1, i + 1))))
    if (e.key === "ArrowLeft") (e.preventDefault(), setSel((i) => (i === null ? n - 1 : Math.max(0, i - 1))))
    if (e.key === "Escape") setSel(null)
  }

  const sp = title.indexOf(" ")
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 {...stylex.props(styles.title)}>
            {sp < 0 ? title : title.slice(0, sp)}
            {sp < 0 ? null : <span {...stylex.props(styles.rest)}>{title.slice(sp)}</span>}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {total ? <span {...stylex.props(styles.total)}>{total}</span> : null}
      </header>

      <ul aria-label="Series" {...stylex.props(styles.legend)}>
        {series.map((s, i) => {
          const on = !hidden.includes(s.id)
          return (
            <li key={s.id}>
              <button type="button" aria-pressed={on} onClick={() => toggle(s.id)} {...stylex.props(styles.key, on ? styles.keyOn : styles.keyOff)}>
                <span aria-hidden {...stylex.props(styles.swatch, styles.bg(COLORS[i % COLORS.length]), !on && styles.swatchOff)} />
                {s.label}
              </button>
            </li>
          )
        })}
      </ul>

      <div {...stylex.props(styles.chart)}>
        <div aria-hidden {...stylex.props(styles.axis)}>
          {ticks.map((t) => (
            <span key={t}>{compact.format(t)}</span>
          ))}
        </div>
        <div
          role="img"
          tabIndex={0}
          aria-label={`${title}. ${sel !== null ? `${labels[sel]}: ${fmt(totals[sel])}.` : "Use the arrow keys to read each bar."}`}
          onPointerDown={pick}
          onPointerMove={(e) => (e.pointerType === "mouse" || e.buttons ? pick(e) : null)}
          onPointerLeave={() => setSel(null)}
          onKeyDown={keys}
          onBlur={() => setSel(null)}
          {...stylex.props(styles.plot)}
        >
          {ticks.map((t) => (
            <span key={t} aria-hidden {...stylex.props(styles.grid, styles.gridAt((t / nice) * 100))} />
          ))}
          {labels.map((l, bi) => (
            <div key={l} {...stylex.props(styles.col, sel !== null && sel !== bi && styles.colDim)}>
              {visible.map((s) =>
                (s.values[bi] ?? 0) > 0 ? <span key={s.id} {...stylex.props(styles.seg, styles.bg(s.color), styles.h((s.values[bi] / nice) * 100))} /> : null,
              )}
            </div>
          ))}
          {sel !== null ? (
            <div aria-hidden {...stylex.props(styles.tip, sel > n / 2 ? styles.tipLeft : styles.tipRight, styles.tipAt(((sel + 0.5) / n) * 100))}>
              <p {...stylex.props(styles.tipTitle)}>{labels[sel]}</p>
              {visible.map((s) => (
                <p key={s.id} {...stylex.props(styles.tipRow)}>
                  <span aria-hidden {...stylex.props(styles.swatch, styles.bg(s.color))} />
                  <span {...stylex.props(styles.tipName)}>{s.label}</span>
                  <span {...stylex.props(styles.tipVal)}>{fmt(s.values[sel] ?? 0)}</span>
                </p>
              ))}
              {visible.length > 1 ? (
                <p {...stylex.props(styles.tipRow, styles.tipTotal)}>
                  <span {...stylex.props(styles.tipName)}>Total</span>
                  <span {...stylex.props(styles.tipVal)}>{fmt(totals[sel])}</span>
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
        <div aria-hidden {...stylex.props(styles.xlabels)}>
          {labels.map((l) => (
            <span key={l} {...stylex.props(styles.xl)}>
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 24,
    borderRadius: 28,
    backgroundColor: "#FAFAFA",
    color: "#111214",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 },
  titles: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 20, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em", textWrap: "balance" },
  rest: { color: "#5D5F66", fontWeight: 500 },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5D5F66" },
  total: {
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    height: 22,
    paddingInline: 9,
    borderRadius: 999,
    backgroundColor: "#F0F0F1",
    fontSize: 11.5,
    fontWeight: 700,
    whiteSpace: "nowrap",
  },
  legend: { display: "flex", flexWrap: "wrap", gap: 6, margin: 0, padding: 0, listStyle: "none" },
  key: {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    height: 32,
    paddingInline: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    font: "inherit",
    fontSize: 13,
    fontWeight: 600,
    color: "#111214",
    cursor: "pointer",
    whiteSpace: "nowrap",
    outlineColor: "#111214",
    outlineOffset: 2,
  },
  keyOn: { backgroundColor: "#FAFAFA", borderColor: "#DCDDE0" },
  keyOff: { backgroundColor: "transparent", borderColor: "#EAEBED", color: "#5D5F66", textDecoration: "line-through" },
  swatch: { width: 10, height: 10, borderRadius: "50%", flexShrink: 0 },
  swatchOff: { opacity: 0.35 },
  bg: (c: string) => ({ backgroundColor: c }),
  chart: { display: "grid", gridTemplateColumns: "34px minmax(0, 1fr)", gridTemplateRows: "240px auto", columnGap: 8, rowGap: 8 },
  axis: { display: "flex", flexDirection: "column", justifyContent: "space-between", marginBlock: -6, fontSize: 11, color: "#5D5F66", textAlign: "right" },
  plot: {
    position: "relative",
    display: "flex",
    alignItems: "flex-end",
    gap: 6,
    touchAction: "pan-y",
    cursor: "crosshair",
    borderRadius: 6,
    outlineColor: "#111214",
    outlineOffset: 4,
  },
  grid: { position: "absolute", left: 0, right: 0, height: 1, backgroundColor: "#EAEBED", pointerEvents: "none" },
  gridAt: (pct: number) => ({ bottom: `${pct}%` }),
  col: {
    position: "relative",
    zIndex: 1,
    flexGrow: 1,
    flexBasis: 0,
    height: "100%",
    display: "flex",
    flexDirection: "column-reverse",
    alignItems: "center",
    gap: 2,
    transitionProperty: "opacity",
    transitionDuration: "160ms",
  },
  colDim: { opacity: 0.35 },
  seg: { width: "100%", maxWidth: 30, minHeight: 3, borderRadius: 999 },
  h: (pct: number) => ({ height: `calc(${pct}% - 2px)` }),
  tip: {
    position: "absolute",
    zIndex: 3,
    top: 0,
    display: "grid",
    gap: 4,
    minWidth: 160,
    paddingBlock: 10,
    paddingInline: 12,
    borderRadius: 16,
    backgroundColor: "#111214",
    color: "#FFFFFF",
    fontSize: 12.5,
    pointerEvents: "none",
  },
  tipAt: (pct: number) => ({ left: `${pct}%` }),
  tipRight: { transform: "translateX(12px)" },
  tipLeft: { transform: "translateX(calc(-100% - 12px))" },
  tipTitle: { margin: 0, fontWeight: 700, fontSize: 13 },
  tipRow: { display: "flex", alignItems: "center", gap: 7, margin: 0 },
  tipName: { flexGrow: 1 },
  tipVal: { fontWeight: 700, fontVariantNumeric: "tabular-nums" },
  tipTotal: { borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "rgba(255,255,255,.18)", paddingTop: 4, marginTop: 2 },
  xlabels: { gridColumn: "2", display: "flex", gap: 6 },
  xl: { flexGrow: 1, flexBasis: 0, fontSize: 11, color: "#5D5F66", whiteSpace: "nowrap", textAlign: "center" },
})
