import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDownRight01Icon, ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import type { KpiProps } from "../_contract"

export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  const up = delta >= 0
  const good = up === upIsGood
  return (
    <section {...stylex.props(styles.root)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.label)}>{label}</h2>
        <p {...stylex.props(styles.comparison)}>{comparison}</p>
      </header>
      <div {...stylex.props(styles.figure)}>
        <span {...stylex.props(styles.value)}>{value}</span>
        {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
      </div>
      <div {...stylex.props(styles.foot)}>
        <span {...stylex.props(styles.delta, good ? styles.good : styles.bad)}>
          <HugeiconsIcon icon={up ? ArrowUpRight01Icon : ArrowDownRight01Icon} size={14} strokeWidth={2} />
          {Math.abs(delta).toFixed(1)}%
        </span>
        {trend?.length ? <Bars values={trend} /> : null}
      </div>
    </section>
  )
}

function Bars({ values }: { values: number[] }) {
  const max = Math.max(...values)
  return (
    <svg viewBox={`0 0 ${values.length * 6} 20`} width={values.length * 6} height={20} aria-hidden {...stylex.props(styles.bars)}>
      {values.map((v, i) => {
        const h = Math.max(2, (v / max) * 20)
        return <rect key={i} x={i * 6} y={20 - h} width={3} height={h} rx={1} fill={i === values.length - 1 ? "#1b1a18" : "#d9d4cb"} />
      })}
    </svg>
  )
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    padding: 16,
    minWidth: 0,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#e7e3dc",
    borderRadius: 10,
    color: "#1b1a18",
    fontFamily: "inherit",
  },
  head: { display: "flex", flexDirection: "column", gap: 2 },
  label: { margin: 0, fontSize: 13, fontWeight: 500 },
  comparison: { margin: 0, fontSize: 12, color: "#8a857d" },
  figure: { display: "flex", alignItems: "baseline", gap: 6 },
  value: { fontSize: 30, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  unit: { fontSize: 13, color: "#8a857d" },
  foot: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12 },
  delta: { display: "inline-flex", alignItems: "center", gap: 2, fontSize: 12, fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  good: { color: "#1f7a4d" },
  bad: { color: "#b8382c" },
  bars: { flexShrink: 0 },
})
