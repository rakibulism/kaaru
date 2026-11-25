"use client"

import { useState, type KeyboardEvent, type PointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"

import type { BarChartProps } from "../_contract"

const int = new Intl.NumberFormat("en-US")
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })

/** Lollipop stems on a dashed grid: hairline ink stems with ring caps, the called-out bar's cap lit lime, an ink pill callout on scrub. */
export function BarChart({ title, subtitle, data, unit, highlight }: BarChartProps) {
  const [sel, setSel] = useState<number | null>(null)
  const n = data.length
  const max = Math.max(1, ...data.map((d) => d.value))
  const step = 10 ** Math.floor(Math.log10(max)) / 2
  const top = Math.ceil(max / step) * step
  const fmt = (v: number) => `${int.format(v)}${unit ?? ""}`

  const pick = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - r.left - 40
    setSel(Math.max(0, Math.min(n - 1, Math.floor((x / (r.width - 40)) * n))))
  }
  const keys = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") (e.preventDefault(), setSel((i) => (i === null ? 0 : Math.min(n - 1, i + 1))))
    if (e.key === "ArrowLeft") (e.preventDefault(), setSel((i) => (i === null ? n - 1 : Math.max(0, i - 1))))
    if (e.key === "Escape") setSel(null)
  }
  const s = sel !== null ? data[sel] : null

  return (
    <section {...stylex.props(styles.card)}>
      <h2 {...stylex.props(styles.h)}>
        <span>{title}</span>
        <span {...stylex.props(styles.quiet)}>{subtitle}</span>
      </h2>
      <div
        role="group"
        tabIndex={0}
        aria-label={`${title} chart. Use left and right arrows to read each bar.`}
        onPointerDown={pick}
        onPointerMove={(e) => (e.pointerType === "mouse" || e.buttons ? pick(e) : null)}
        onPointerLeave={() => setSel(null)}
        onBlur={() => setSel(null)}
        onKeyDown={keys}
        {...stylex.props(styles.plot)}
      >
        {[1, 0.5, 0].map((g) => (
          <div key={g} aria-hidden {...stylex.props(styles.gridLine, styles.gy(g))}>
            <span {...stylex.props(styles.tick)}>{compact.format(top * g)}</span>
          </div>
        ))}
        <div {...stylex.props(styles.cols, styles.n(n))}>
          {data.map((d, j) => {
            const on = j === sel || (sel === null && d.label === highlight)
            return (
              <div key={d.label} {...stylex.props(styles.col)}>
                <div {...stylex.props(styles.stemBox)}>
                  <span {...stylex.props(styles.stem, styles.stemH((d.value / top) * 100), on && styles.stemOn, sel !== null && !on && styles.dim)}>
                    <span {...stylex.props(styles.cap, on && styles.capOn)} />
                  </span>
                </div>
                <span {...stylex.props(styles.x)}>{d.label}</span>
              </div>
            )
          })}
        </div>
        {s && sel !== null ? (
          <div aria-hidden {...stylex.props(styles.callout, styles.cx((sel + 0.5) / n))}>
            <strong>{s.label}</strong>
            <span>{fmt(s.value)}</span>
          </div>
        ) : null}
      </div>
      <p aria-live="polite" {...stylex.props(styles.sr)}>
        {s ? `${s.label}: ${fmt(s.value)}` : ""}
      </p>
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 16,
    minWidth: 0,
    padding: 24,
    borderRadius: 28,
    backgroundColor: "#18181B",
    color: "#F4F4F6",
    fontFamily: "inherit",
  },
  h: { display: "flex", flexDirection: "column", margin: 0, fontSize: 22, fontWeight: 400, lineHeight: 1.12, letterSpacing: "-0.02em" },
  quiet: { color: "#8E8E98" },
  plot: {
    position: "relative",
    height: 240,
    paddingLeft: 40,
    touchAction: "pan-y",
    cursor: "crosshair",
    borderRadius: 12,
    userSelect: "none",
    outlineColor: "#DDF247",
    outlineOffset: 4,
  },
  gridLine: { position: "absolute", left: 40, right: 0, height: 0, borderTopWidth: 1, borderTopStyle: "dashed", borderTopColor: "#33333A" },
  gy: (g: number) => ({ bottom: `calc(28px + (100% - 28px) * ${g})` }),
  tick: { position: "absolute", left: -40, top: -8, width: 34, textAlign: "right", fontSize: 11, color: "#A6A6B0" },
  cols: { position: "absolute", left: 40, right: 0, top: 0, bottom: 0, display: "grid" },
  n: (n: number) => ({ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }),
  col: { display: "flex", flexDirection: "column", alignItems: "center", minWidth: 0 },
  stemBox: { position: "relative", flexGrow: 1, width: "100%", display: "flex", justifyContent: "center", alignItems: "flex-end" },
  stem: {
    position: "relative",
    width: 2,
    borderRadius: 2,
    backgroundColor: "#F4F4F6",
    transitionProperty: "height, opacity",
    transitionDuration: "500ms",
    transitionTimingFunction: "cubic-bezier(.32,.72,0,1)",
  },
  stemH: (pct: number) => ({ height: `${pct}%` }),
  stemOn: { width: 3 },
  dim: { opacity: 0.35 },
  cap: {
    boxSizing: "border-box",
    position: "absolute",
    left: "50%",
    top: -6,
    width: 12,
    height: 12,
    marginLeft: -6,
    borderRadius: 999,
    backgroundColor: "#18181B",
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#F4F4F6",
  },
  capOn: { backgroundColor: "#DDF247", width: 16, height: 16, marginLeft: -8, top: -8 },
  x: { height: 28, display: "flex", alignItems: "flex-end", fontSize: 11, color: "#A6A6B0", whiteSpace: "nowrap" },
  callout: {
    position: "absolute",
    top: 0,
    transform: "translateX(-50%)",
    display: "grid",
    gap: 2,
    paddingBlock: 8,
    paddingInline: 12,
    borderRadius: 14,
    backgroundColor: "#F4F4F6",
    color: "#141416",
    fontSize: 12,
    whiteSpace: "nowrap",
    pointerEvents: "none",
  },
  cx: (f: number) => ({ left: `clamp(50px, calc(40px + (100% - 40px) * ${f}), calc(100% - 50px))` }),
  sr: { position: "absolute", width: 1, height: 1, margin: 0, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
