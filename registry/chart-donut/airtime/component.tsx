"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps } from "../_contract"

const int = new Intl.NumberFormat("en-US")

/** Share of a whole as one segmented bar of pastel gradients, then rows with a dotted leader to the value and share. */
export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const total = segments.reduce((a, s) => a + s.value, 0) || 1
  return (
    <section {...stylex.props(styles.card)}>
      <h2 {...stylex.props(styles.h)}>
        <span>{title}</span>
        <span {...stylex.props(styles.quiet)}>{subtitle}</span>
      </h2>
      <div aria-hidden {...stylex.props(styles.bar)}>
        {segments.map((s, i) => (
          <span
            key={s.label}
            {...stylex.props(styles.part, styles.pw((s.value / total) * 100), GRADS[i % GRADS.length], hover !== null && hover !== i && styles.dim)}
          />
        ))}
      </div>
      <ul {...stylex.props(styles.list)}>
        {segments.map((s, i) => (
          <li
            key={s.label}
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
            {...stylex.props(styles.row, hover === i && styles.rowOn)}
          >
            <span aria-hidden {...stylex.props(styles.sw, GRADS[i % GRADS.length])} />
            <span {...stylex.props(styles.name)}>{s.label}</span>
            <span aria-hidden {...stylex.props(styles.dotted)} />
            <span {...stylex.props(styles.val)}>{int.format(s.value)}</span>
            <span {...stylex.props(styles.share)}>{Math.round((s.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
      <p {...stylex.props(styles.total)}>
        <span>Total</span>
        <strong {...stylex.props(styles.totalVal)}>
          {centerValue} <span {...stylex.props(styles.totalLabel)}>{centerLabel}</span>
        </strong>
      </p>
    </section>
  )
}

const g = stylex.create({
  g1: { backgroundImage: "radial-gradient(120% 90% at 15% 10%, #F2E07A 0%, transparent 55%), radial-gradient(90% 90% at 90% 95%, #7DBE6A 0%, transparent 60%), linear-gradient(160deg, #D9E36A, #9CCB72)" },
  g2: { backgroundImage: "radial-gradient(110% 90% at 85% 10%, #F6C58A 0%, transparent 55%), radial-gradient(100% 90% at 10% 100%, #E2604F 0%, transparent 60%), linear-gradient(160deg, #F3A26B, #E8796A)" },
  g3: { backgroundImage: "radial-gradient(110% 90% at 10% 10%, #A6B6F2 0%, transparent 60%), radial-gradient(100% 90% at 95% 95%, #F0D2E6 0%, transparent 55%), linear-gradient(160deg, #B5B6EE, #CDA9E6)" },
  g4: { backgroundImage: "radial-gradient(110% 90% at 85% 5%, #F8C9BD 0%, transparent 55%), radial-gradient(100% 90% at 10% 95%, #E3678C 0%, transparent 60%), linear-gradient(160deg, #F69BBB, #EC7D9C)" },
  g5: { backgroundImage: "radial-gradient(110% 90% at 10% 5%, #DCEFA0 0%, transparent 55%), radial-gradient(100% 90% at 95% 95%, #6FC2C6 0%, transparent 60%), linear-gradient(160deg, #A6DDC6, #84CBC9)" },
  g6: { backgroundImage: "radial-gradient(70% 90% at 0% 0%, #F6D98A 0%, transparent 60%), radial-gradient(80% 100% at 100% 0%, #F2A9CF 0%, transparent 60%), linear-gradient(135deg, #F4C6A6, #D9B8EA)" },
})
const GRADS = [g.g1, g.g2, g.g3, g.g4, g.g5, g.g6]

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
  bar: { display: "flex", gap: 4, height: 44, borderRadius: 16, overflow: "hidden" },
  part: { height: "100%", minWidth: 6, borderRadius: 10, backgroundSize: "cover", transitionProperty: "opacity", transitionDuration: "160ms" },
  pw: (pct: number) => ({ flexBasis: `${pct}%` }),
  dim: { opacity: 0.35 },
  list: { display: "grid", margin: 0, padding: 0, listStyle: "none" },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    minHeight: 44,
    paddingInline: 6,
    marginInline: -6,
    borderRadius: 10,
    fontSize: 14,
    transitionProperty: "background-color",
    transitionDuration: "160ms",
  },
  rowOn: { backgroundColor: "#222226" },
  sw: { width: 12, height: 12, flexShrink: 0, borderRadius: 999 },
  name: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 },
  dotted: { flexGrow: 1, height: 0, minWidth: 12, borderTopWidth: 2, borderTopStyle: "dotted", borderTopColor: "#33333A" },
  val: { fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  share: { width: 40, flexShrink: 0, textAlign: "right", fontSize: 13, color: "#A6A6B0", fontVariantNumeric: "tabular-nums" },
  total: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    margin: 0,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#26262B",
    fontSize: 14,
  },
  totalVal: { fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  totalLabel: { fontWeight: 400, color: "#A6A6B0" },
})
