import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ChartLineData01Icon } from "@hugeicons/core-free-icons"

import type { KpiProps } from "../_contract"

/** Charcoal squircle tile: an outline icon well, a big figure with a quiet currency and decimals, a soft delta badge and a bar glyph of the trend. */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  const up = delta >= 0
  const good = up === upIsGood
  return (
    <section {...stylex.props(styles.tile)}>
      <span aria-hidden {...stylex.props(styles.well)}>
        <HugeiconsIcon icon={ChartLineData01Icon} size={18} strokeWidth={1.5} />
      </span>
      <h2 {...stylex.props(styles.label)}>{label}</h2>
      <div {...stylex.props(styles.bottom)}>
        <div {...stylex.props(styles.valueCol)}>
          <Figure text={value} unit={unit} />
          <span {...stylex.props(styles.cmp)}>
            <span {...stylex.props(styles.delta, good ? styles.good : styles.bad)}>
              <span aria-hidden>{up ? "↑" : "↓"}</span>
              {Math.abs(delta).toFixed(1)}%<span {...stylex.props(styles.sr)}> {up ? "up" : "down"}</span>
            </span>
            <span {...stylex.props(styles.prev)}>{comparison}</span>
          </span>
        </div>
        {trend?.length ? <Glyph values={trend} /> : null}
      </div>
    </section>
  )
}

/** "$1,186.40" → a small quiet "$", the figure, quiet decimals. */
function Figure({ text, unit }: { text: string; unit?: string }) {
  const m = text.match(/^(\$?)([\d,]+)(\.\d+)?$/)
  return (
    <span {...stylex.props(styles.fig)}>
      {m ? (
        <>
          {m[1] ? <span {...stylex.props(styles.cur)}>{m[1]}</span> : null}
          {m[2]}
          {m[3] ? <span {...stylex.props(styles.tail)}>{m[3]}</span> : null}
        </>
      ) : (
        text
      )}
      {unit ? <span {...stylex.props(styles.tail)}>{unit}</span> : null}
    </span>
  )
}

function Glyph({ values }: { values: number[] }) {
  const last = values.slice(-7)
  const min = Math.min(...last)
  const max = Math.max(...last)
  return (
    <span aria-hidden {...stylex.props(styles.glyph)}>
      {last.map((v, i) => (
        <span key={i} {...stylex.props(styles.bar, styles.h(Math.max(3, Math.round(6 + ((v - min) / (max - min || 1)) * 20))))} />
      ))}
    </span>
  )
}

const styles = stylex.create({
  tile: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    minWidth: 0,
    minHeight: 200,
    padding: 20,
    borderRadius: 28,
    backgroundColor: "#18181B",
    color: "#F4F4F6",
    fontFamily: "inherit",
  },
  well: {
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    width: 40,
    height: 40,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#33333A",
  },
  label: { margin: 0, marginTop: 6, fontSize: 16, fontWeight: 400 },
  bottom: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 8, marginTop: "auto" },
  valueCol: { display: "grid", gap: 8, minWidth: 0 },
  fig: { fontSize: 40, fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 1, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" },
  cur: { fontSize: "0.55em", fontWeight: 300, marginRight: 2, verticalAlign: "0.5em", color: "#A6A6B0" },
  tail: { color: "#8E8E98", fontWeight: 300 },
  cmp: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" },
  delta: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    gap: 2,
    height: 22,
    paddingInline: 8,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  good: { backgroundColor: "#13301F", color: "#6BDB98" },
  bad: { backgroundColor: "#3A1A15", color: "#FF8A75" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
  prev: { fontSize: 12, color: "#A6A6B0" },
  glyph: { display: "flex", alignItems: "flex-end", gap: 4, height: 28, flexShrink: 0 },
  bar: { width: 3, borderRadius: 2, backgroundColor: "#F4F4F6" },
  h: (px: number) => ({ height: px }),
})
