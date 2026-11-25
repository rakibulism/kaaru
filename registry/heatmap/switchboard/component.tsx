"use client"

import { useId, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { HeatmapProps } from "../_contract"

const STEPS = 5

export function Heatmap({ title, subtitle, rows, columns, values, unit = "" }: HeatmapProps) {
  const id = useId()
  const transposed = columns.map((_, c) => rows.map((_, r) => values[r]?.[c] ?? 0))
  return (
    <section aria-labelledby={id} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 id={id} {...stylex.props(styles.title)}>
          {title}
        </h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.wide)}>
        <Matrix rows={rows} cols={columns} values={values} unit={unit} label={title} />
      </div>
      {/* Phone: turned on its side so the day runs down the tall screen. */}
      <div {...stylex.props(styles.tall)}>
        <Matrix rows={columns} cols={rows} values={transposed} unit={unit} label={title} />
      </div>
    </section>
  )
}

function Matrix({ rows, cols, values, unit, label }: { rows: string[]; cols: string[]; values: number[][]; unit: string; label: string }) {
  const max = Math.max(...values.flat(), 1)
  const [pick, setPick] = useState<{ r: number; c: number } | null>(null)
  const step = (v: number) => Math.min(STEPS - 1, Math.floor((v / max) * STEPS))
  const cur = pick ? values[pick.r][pick.c] : null

  return (
    <div {...stylex.props(styles.wrap)}>
      <p {...stylex.props(styles.readout)} aria-live="polite">
        {pick && cur !== null ? (
          <>
            <strong {...stylex.props(styles.strong)}>
              {rows[pick.r]} {cols[pick.c]}
            </strong>{" "}
            {cur} {unit}
          </>
        ) : (
          "Hover or focus a cell"
        )}
      </p>
      <div role="grid" aria-label={label} {...stylex.props(styles.grid)} onPointerLeave={() => setPick(null)}>
        <div role="row" {...stylex.props(styles.row, styles.cols(cols.length))}>
          <span role="columnheader" />
          {cols.map((c) => (
            <span key={c} role="columnheader" {...stylex.props(styles.colHead)}>
              {c}
            </span>
          ))}
        </div>
        {rows.map((r, ri) => (
          <div key={r} role="row" {...stylex.props(styles.row, styles.cols(cols.length))}>
            <span role="rowheader" {...stylex.props(styles.rowHead)}>
              {r}
            </span>
            {cols.map((c, ci) => {
              const v = values[ri]?.[ci] ?? 0
              return (
                <span
                  key={c}
                  role="gridcell"
                  tabIndex={0}
                  aria-label={`${r} ${c}: ${v} ${unit}`}
                  onPointerEnter={() => setPick({ r: ri, c: ci })}
                  onFocus={() => setPick({ r: ri, c: ci })}
                  {...stylex.props(styles.cell, pick?.r === ri && pick?.c === ci && styles.on)}
                >
                  <span {...stylex.props(styles.lamp, LEVEL[step(v)], styles.scale(0.3 + 0.7 * (v / max)))} />
                </span>
              )
            })}
          </div>
        ))}
      </div>
      <div aria-hidden {...stylex.props(styles.legend)}>
        Fewer
        {Array.from({ length: STEPS }, (_, i) => (
          <span key={i} {...stylex.props(styles.key, LEVEL[i], styles.scale(0.4 + 0.6 * (i / (STEPS - 1))))} />
        ))}
        More
      </div>
    </div>
  )
}

const PHONE = "@media (max-width: 600px)"

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
    minWidth: 0,
    padding: 20,
    backgroundColor: "#1B2224",
    backgroundImage: "linear-gradient(165deg, rgba(255,255,255,0.035), rgba(255,255,255,0) 55%)",
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.06)",
    color: "#F2F4F3",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 16, fontWeight: 400, letterSpacing: "-0.005em" },
  subtitle: { margin: 0, fontSize: 13, color: "#99A8A3" },
  wide: { display: { default: "block", [PHONE]: "none" }, minWidth: 0 },
  tall: { display: { default: "none", [PHONE]: "block" }, minWidth: 0 },
  wrap: { display: "grid", gap: 10, minWidth: 0 },
  readout: { margin: 0, fontSize: 13, color: "#99A8A3", minHeight: 20, fontVariantNumeric: "tabular-nums" },
  strong: { color: "#F2F4F3", fontWeight: 400 },
  grid: { display: "grid", gap: 3, minWidth: 0 },
  row: { display: "grid", gap: 3, alignItems: "center" },
  cols: (n: number) => ({ gridTemplateColumns: `34px repeat(${n}, minmax(0, 1fr))` }),
  colHead: { fontSize: 11, color: "#99A8A3", textAlign: "center", overflow: "hidden", whiteSpace: "nowrap" },
  rowHead: { fontSize: 12, color: "#99A8A3" },
  cell: {
    display: "grid",
    placeItems: "center",
    height: 28,
    borderRadius: 8,
    outlineColor: "#3DDC68",
    outlineOffset: 1,
    outlineWidth: { default: 0, ":focus-visible": 2 },
    outlineStyle: "solid",
  },
  on: { backgroundColor: "rgba(255,255,255,0.08)" },
  lamp: { width: 18, height: 18, borderRadius: 999, transitionProperty: "transform", transitionDuration: "200ms" },
  scale: (k: number) => ({ transform: `scale(${k.toFixed(3)})` }),
  l0: { backgroundColor: "#22322F" },
  l1: { backgroundColor: "#24483D" },
  l2: { backgroundColor: "#2E6B55" },
  l3: { backgroundColor: "#3E9670" },
  l4: { backgroundColor: "#5FD08F" },
  legend: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 4, fontSize: 11, color: "#99A8A3" },
  key: { width: 10, height: 10, borderRadius: 999 },
})

const LEVEL = [styles.l0, styles.l1, styles.l2, styles.l3, styles.l4]
