"use client"

import * as stylex from "@stylexjs/stylex"

import type { DonutChartProps } from "../_contract"

const CX = 160
const CY = 150
const R = 128
const GAP = 1.4 // degrees between segments
const FILLS = ["#FF6A13", "#F6BF17", "#9D9A98", "#D8D2C4", "#0E2440", "#CC4808"]

/** Point on the arc: 180° is the left end, 0° the right end. */
const pt = (deg: number) => [CX + R * Math.cos((deg * Math.PI) / 180), CY - R * Math.sin((deg * Math.PI) / 180)] as const

/** A thin half-arc split into parts on frosted glass, the total set large under it, and a two-column legend. */
export function DonutChart({ title, subtitle, segments, centerValue, centerLabel }: DonutChartProps) {
  const total = segments.reduce((a, s) => a + s.value, 0) || 1
  let start = 180
  const arcs = segments.map((seg, i) => {
    const sweep = (seg.value / total) * 180
    const a0 = start - (i === 0 ? 0 : GAP / 2)
    const a1 = start - sweep + (i === segments.length - 1 ? 0 : GAP / 2)
    start -= sweep
    const [x0, y0] = pt(a0)
    const [x1, y1] = pt(a1)
    return { d: `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`, seg, i }
  })

  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <figure {...stylex.props(styles.figure)}>
        <svg viewBox="0 0 320 170" role="img" aria-label={`${title}: ${segments.map((s) => `${s.label} ${s.value.toLocaleString("en-US")}`).join(", ")}`} {...stylex.props(styles.svg)}>
          {arcs.map(({ d, seg, i }) => (
            <path key={seg.label} d={d} fill="none" stroke={FILLS[i % FILLS.length]} strokeWidth={9} strokeLinecap="butt">
              <title>{`${seg.label} · ${seg.value.toLocaleString("en-US")}`}</title>
            </path>
          ))}
        </svg>
        <figcaption {...stylex.props(styles.center)}>
          <span {...stylex.props(styles.total)}>{centerValue}</span>
          <span {...stylex.props(styles.caption)}>{centerLabel}</span>
        </figcaption>
      </figure>
      <ul {...stylex.props(styles.legend)}>
        {segments.map((s, i) => (
          <li key={s.label} {...stylex.props(styles.item)}>
            <span aria-hidden {...stylex.props(styles.swatch, styles.fill(FILLS[i % FILLS.length]))} />
            <span {...stylex.props(styles.itemLabel)}>{s.label}</span>
            <span {...stylex.props(styles.itemValue)}>{s.value.toLocaleString("en-US")}</span>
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
    gap: 18,
    minWidth: 0,
    padding: 22,
    borderRadius: 20,
    backgroundColor: "#F2EEE7",
    backgroundImage:
      "radial-gradient(120% 60% at 0% 0%, rgba(255,255,255,.45) 0%, rgba(255,255,255,0) 60%), linear-gradient(140deg, rgba(255,255,255,.58) 0%, rgba(255,255,255,.38) 100%)",
    backdropFilter: "blur(22px) saturate(1.7)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.9)",
    color: "#1F201D",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#585652" },
  figure: { position: "relative", margin: 0 },
  svg: { display: "block", width: "100%", height: "auto" },
  center: { position: "absolute", left: 0, right: 0, bottom: "14%", display: "grid", justifyItems: "center", gap: 2 },
  total: { fontSize: 34, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  caption: { fontSize: 13, color: "#585652" },
  legend: { listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10, columnGap: 18 },
  item: { display: "grid", gridTemplateColumns: "10px minmax(0, 1fr) auto", alignItems: "center", gap: 8, fontSize: 13 },
  swatch: { width: 10, height: 10, borderRadius: 999 },
  fill: (c: string) => ({ backgroundColor: c }),
  itemLabel: { color: "#585652", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  itemValue: { fontVariantNumeric: "tabular-nums" },
})
