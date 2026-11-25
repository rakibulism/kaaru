"use client"

import { useId, useState, type KeyboardEvent, type PointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"
import { area, curveMonotoneX, line } from "d3-shape"

import type { AreaChartProps } from "../_contract"

const COLORS = ["#9db4ff", "#5b6072", "#3d4150"]
const DASHES: (string | undefined)[] = [undefined, undefined, "3 3"]
const FILL = [0.32, 0.22, 0]
const NARROW = "@media (max-width: 479px)"

function niceMax(v: number) {
  if (v <= 0) return 1
  const step = Math.pow(10, Math.floor(Math.log10(v))) / 2
  return Math.ceil(v / step) * step
}

export function AreaChart({ title, subtitle, labels, series, unit = "", total }: AreaChartProps) {
  const gid = useId()
  const [active, setActive] = useState<number | null>(null)
  const n = labels.length
  const max = niceMax(Math.max(...series.flatMap((s) => s.values)))
  const x = (i: number) => (n <= 1 ? 50 : (i / (n - 1)) * 100)
  const y = (v: number) => 100 - (v / max) * 100
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max)
  const path = line<number>().x((_, i) => x(i)).y(y).curve(curveMonotoneX)
  const fillPath = area<number>().x((_, i) => x(i)).y0(100).y1(y).curve(curveMonotoneX)

  const clamp = (i: number) => Math.max(0, Math.min(n - 1, i))
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setActive(clamp(Math.round(((e.clientX - r.left) / r.width) * (n - 1))))
  }
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") setActive((a) => clamp((a ?? -1) + 1))
    else if (e.key === "ArrowLeft") setActive((a) => clamp((a ?? n) - 1))
    else if (e.key === "Escape") setActive(null)
    else return
    e.preventDefault()
  }

  return (
    <section {...stylex.props(styles.root)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
          {total ? <p {...stylex.props(styles.insight)}>{total}</p> : null}
        </div>
        {series.length > 1 ? (
          <ul {...stylex.props(styles.legend)}>
            {series.map((s, si) => (
              <li key={s.id} {...stylex.props(styles.legendItem)}>
                <Swatch color={COLORS[si % COLORS.length]} dash={DASHES[si % DASHES.length]} />
                {s.label}
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      <div {...stylex.props(styles.chart)}>
        <div
          tabIndex={0}
          role="group"
          aria-label={`${title}. Use the left and right arrow keys to read values.`}
          onPointerMove={onMove}
          onPointerLeave={() => setActive(null)}
          onFocus={() => setActive((a) => a ?? n - 1)}
          onBlur={() => setActive(null)}
          onKeyDown={onKey}
          {...stylex.props(styles.plot)}
        >
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden {...stylex.props(styles.svg)}>
            <defs>
              {series.map((s, si) => (
                <linearGradient key={s.id} id={`${gid}-${si}`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor={COLORS[si % COLORS.length]} stopOpacity={FILL[si % FILL.length]} />
                  <stop offset="100%" stopColor={COLORS[si % COLORS.length]} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            {ticks.map((t) => (
              <line key={t} x1={0} x2={100} y1={y(t)} y2={y(t)} stroke="#26282c" strokeDasharray={t === 0 ? undefined : "2 3"} vectorEffect="non-scaling-stroke" />
            ))}
            {series.map((s, si) =>
              FILL[si % FILL.length] ? <path key={`${s.id}-fill`} d={fillPath(s.values) ?? ""} fill={`url(#${gid}-${si})`} /> : null,
            )}
            {series.map((s, si) => (
              <path
                key={s.id}
                d={path(s.values) ?? ""}
                fill="none"
                stroke={COLORS[si % COLORS.length]}
                strokeWidth={si === 0 ? 2 : 1.5}
                strokeDasharray={DASHES[si % DASHES.length]}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {active !== null ? (
            <>
              <div aria-hidden {...stylex.props(styles.guide, styles.left(`${x(active)}%`))} />
              {series.map((s, si) => (
                <div
                  key={s.id}
                  aria-hidden
                  {...stylex.props(styles.dot, styles.at(`${x(active)}%`, `${y(s.values[active] ?? 0)}%`), styles.fill(COLORS[si % COLORS.length]))}
                />
              ))}
              <div role="status" {...stylex.props(styles.tip, x(active) > 60 ? styles.tipLeft : styles.tipRight, styles.left(`${x(active)}%`))}>
                <span {...stylex.props(styles.tipTitle)}>{labels[active]}</span>
                {series.map((s, si) => (
                  <span key={s.id} {...stylex.props(styles.tipRow)}>
                    <Swatch color={COLORS[si % COLORS.length]} dash={DASHES[si % DASHES.length]} />
                    <span {...stylex.props(styles.tipLabel)}>{s.label}</span>
                    <span {...stylex.props(styles.tipValue)}>
                      {s.values[active]}
                      {unit}
                    </span>
                  </span>
                ))}
              </div>
            </>
          ) : null}
        </div>
        <div aria-hidden {...stylex.props(styles.yAxis)}>
          {ticks.map((t) => (
            <span key={t} {...stylex.props(styles.yTick, styles.top(`${y(t)}%`))}>
              {t}
              {unit}
            </span>
          ))}
        </div>
        <div aria-hidden {...stylex.props(styles.xAxis)}>
          {labels.map((l, i) => (
            <span
              key={l}
              {...stylex.props(
                styles.xTick,
                styles.left(`${x(i)}%`),
                i === 0 ? styles.alignStart : i === n - 1 ? styles.alignEnd : styles.alignMid,
                i % 2 === 1 && i !== n - 1 && styles.thin,
              )}
            >
              {l}
            </span>
          ))}
        </div>
      </div>

    </section>
  )
}

function Swatch({ color, dash }: { color: string; dash?: string }) {
  return (
    <svg width={14} height={6} viewBox="0 0 14 6" aria-hidden>
      <line x1={0} x2={14} y1={3} y2={3} stroke={color} strokeWidth={2} strokeDasharray={dash} />
    </svg>
  )
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 24,
    padding: 24,
    minWidth: 0,
    backgroundColor: "#17181b",
    borderRadius: 18,
    color: "#ececee",
    fontFamily: "inherit",
  },
  head: { display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: 16 },
  titles: { display: "flex", flexDirection: "column", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 15, fontWeight: 400 },
  subtitle: { margin: 0, fontSize: 12, color: "#8d9098" },
  insight: { margin: 0, marginTop: 12, fontSize: 34, fontVariantNumeric: "tabular-nums", fontWeight: 300, letterSpacing: "-0.02em", color: "#ececee" },
  legend: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 16 },
  legendItem: { display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12, color: "#a9acb4" },
  chart: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 36px",
    gridTemplateRows: "200px 18px",
    columnGap: 10,
    rowGap: 8,
  },
  plot: {
    position: "relative",
    gridColumn: 1,
    gridRow: 1,
    cursor: "crosshair",
    outlineOffset: 4,
    outlineColor: "#9db4ff",
    borderRadius: 4,
    touchAction: "pan-y",
  },
  svg: { position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" },
  guide: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: "#3a3d45",
    pointerEvents: "none",
  },
  dot: {
    position: "absolute",
    width: 8,
    height: 8,
    borderRadius: "50%",
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#17181b",
    transform: "translate(-50%, -50%)",
    boxSizing: "content-box",
    pointerEvents: "none",
  },
  tip: {
    position: "absolute",
    top: 0,
    display: "flex",
    flexDirection: "column",
    gap: 6,
    minWidth: 150,
    padding: "10px 12px",
    backgroundColor: "#1f2126",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#2c2f35",
    borderRadius: 12,
    fontSize: 12,
    pointerEvents: "none",
    zIndex: 1,
  },
  tipRight: { transform: "translateX(12px)" },
  tipLeft: { transform: "translateX(calc(-100% - 12px))" },
  tipTitle: { color: "#8d9098" },
  tipRow: { display: "flex", alignItems: "center", gap: 8 },
  tipLabel: { flex: 1, color: "#a9acb4" },
  tipValue: { fontVariantNumeric: "tabular-nums", color: "#ececee" },
  yAxis: { position: "relative", gridColumn: 2, gridRow: 1 },
  yTick: {
    position: "absolute",
    right: 0,
    transform: "translateY(-50%)",
    fontSize: 11,
    color: "#6c6f77",
    fontVariantNumeric: "tabular-nums",
  },
  xAxis: { position: "relative", gridColumn: 1, gridRow: 2 },
  xTick: { position: "absolute", top: 0, fontSize: 11, color: "#6c6f77", whiteSpace: "nowrap" },
  alignStart: { transform: "none" },
  alignMid: { transform: "translateX(-50%)" },
  alignEnd: { transform: "translateX(-100%)" },
  thin: { display: { default: "block", [NARROW]: "none" } },
  left: (left: string) => ({ left }),
  top: (top: string) => ({ top }),
  at: (left: string, top: string) => ({ left, top }),
  fill: (backgroundColor: string) => ({ backgroundColor }),
})
