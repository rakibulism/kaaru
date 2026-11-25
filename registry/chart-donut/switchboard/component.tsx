"use client"

import { useId, useState } from "react"
import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps } from "../_contract"

const COLORS = ["#5FD08F", "#3E9670", "#7CC4CC", "#8A9A95", "#E65753", "#B04A47"]
const SIZE = 132
const STROKE = 10
const num = new Intl.NumberFormat("en-US")

export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const id = useId()
  const [active, setActive] = useState<number | null>(null)
  const parts = segments.slice(0, 6)
  const total = parts.reduce((a, p) => a + p.value, 0) || 1
  const r = 50 - STROKE / 2 - 1
  const C = 2 * Math.PI * r
  const gap = parts.filter((p) => p.value > 0).length > 1 ? 2.2 : 0
  let offset = 0

  return (
    <section aria-labelledby={id} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 id={id} {...stylex.props(styles.title)}>
          {title}
        </h2>
        <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
      </header>

      <div {...stylex.props(styles.hero)}>
        <div role="img" aria-label={parts.map((p) => `${p.label} ${num.format(p.value)}`).join(", ")} {...stylex.props(styles.ring)}>
          <svg viewBox="0 0 100 100" width={SIZE} height={SIZE} {...stylex.props(styles.svg)}>
            <circle cx="50" cy="50" r={r} strokeWidth={STROKE} {...stylex.props(styles.track)} />
            {parts.map((p, i) => {
              const len = Math.max(0, (p.value / total) * C - gap)
              const el = (
                <circle
                  key={p.label}
                  cx="50"
                  cy="50"
                  r={r}
                  strokeWidth={STROKE}
                  stroke={COLORS[i]}
                  strokeDasharray={`${len} ${C}`}
                  strokeDashoffset={-offset}
                  opacity={active === null || active === i ? 1 : 0.3}
                  onPointerEnter={() => setActive(i)}
                  onPointerLeave={() => setActive(null)}
                  {...stylex.props(styles.arc)}
                />
              )
              offset += (p.value / total) * C
              return el
            })}
          </svg>
          <div {...stylex.props(styles.center)}>
            <span {...stylex.props(styles.big)}>{active === null ? centerValue : num.format(parts[active].value)}</span>
            <span {...stylex.props(styles.ringSub)}>{active === null ? centerLabel : parts[active].label}</span>
          </div>
        </div>

        <ul {...stylex.props(styles.list)}>
          {parts.map((p, i) => (
            <li
              key={p.label}
              tabIndex={0}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              {...stylex.props(styles.row, active !== null && active !== i && styles.dim)}
            >
              <i aria-hidden {...stylex.props(styles.sw, styles.swColor(COLORS[i]))} />
              <span {...stylex.props(styles.term)}>{p.label}</span>
              <span {...stylex.props(styles.share)}>{((p.value / total) * 100).toFixed(1)}%</span>
              <span {...stylex.props(styles.n)}>{num.format(p.value)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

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
  hero: { display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" },
  ring: { position: "relative", display: "grid", placeItems: "center", flexShrink: 0, width: SIZE, height: SIZE },
  svg: { position: "absolute", inset: 0, transform: "rotate(-90deg)", overflow: "visible" },
  track: { fill: "none", stroke: "rgba(255,255,255,0.07)" },
  arc: { fill: "none", cursor: "pointer", transitionProperty: "stroke-dasharray, opacity", transitionDuration: "300ms" },
  center: { position: "relative", display: "grid", justifyItems: "center", textAlign: "center", maxWidth: SIZE - 30 },
  big: { fontSize: 26, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  ringSub: { marginTop: 4, fontSize: 11, color: "#99A8A3" },
  list: { display: "grid", gap: 10, flexGrow: 1, flexBasis: 180, minWidth: 0, margin: 0, padding: 0, listStyle: "none" },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 14,
    borderRadius: 6,
    outlineColor: "#3DDC68",
    outlineOffset: 2,
    transitionProperty: "opacity",
    transitionDuration: "200ms",
  },
  dim: { opacity: 0.45 },
  sw: { width: 10, height: 10, flexShrink: 0, borderRadius: 999 },
  swColor: (c: string) => ({ backgroundColor: c }),
  term: { flexGrow: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  share: { fontSize: 12, color: "#99A8A3", fontVariantNumeric: "tabular-nums" },
  n: { minWidth: 56, textAlign: "right", fontVariantNumeric: "tabular-nums" },
})
