import * as stylex from "@stylexjs/stylex"

import type { GaugeProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** "4.2" + "MOS" → "4" and ".2": decimals drop to half size, muted. */
function split(text: string) {
  const m = /^([^.%]*?)([.%].*)?$/.exec(text)
  return { main: m?.[1] ?? text, tail: m?.[2] ?? "" }
}

/** Half-circle gauge with dot ticks: the filled arc in ink, a dashed needle and a lime knob at the value. */
export function Gauge({ title, subtitle, value, max, display, unit, goodAbove, caption }: GaugeProps) {
  const r = 86
  const cx = 110
  const cy = 104
  const v = Math.max(0, Math.min(1, value / (max || 1)))
  const r2 = (n: number) => Math.round(n * 100) / 100
  const pt = (t: number, rr = r) => [r2(cx - Math.cos(Math.PI * t) * rr), r2(cy - Math.sin(Math.PI * t) * rr)] as const
  const [kx, ky] = pt(v)
  const ticks = Array.from({ length: 41 }, (_, i) => i / 40)
  const good = goodAbove !== undefined ? Math.max(0, Math.min(1, goodAbove / (max || 1))) : null
  const [first, ...rest] = title.split(" ")
  const { main, tail } = split(display)

  return (
    <section {...stylex.props(styles.panel)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          <span>{first}</span>
          {rest.length ? <span {...stylex.props(styles.rest)}> {rest.join(" ")}</span> : null}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.body)}>
        <svg viewBox="0 0 220 124" role="img" aria-label={`${title}: ${display}${unit ? ` ${unit}` : ""} of ${max}`} {...stylex.props(styles.svg)}>
          {ticks.map((t) => {
            const [x1, y1] = pt(t, r + 10)
            const [x2, y2] = pt(t, r + (Math.round(t * 40) % 5 === 0 ? 20 : 15))
            return <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} stroke={t <= v ? "#151515" : "#C9CBCE"} strokeWidth="1.2" strokeLinecap="round" />
          })}
          {good !== null ? (
            (() => {
              const [x1, y1] = pt(good, r + 6)
              const [x2, y2] = pt(good, r + 24)
              return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2E8A47" strokeWidth="2.4" strokeLinecap="round" />
            })()
          ) : null}
          <path d={`M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="#E1E2E4" strokeWidth="2" />
          <path d={`M${cx - r} ${cy}A${r} ${r} 0 0 1 ${kx} ${ky}`} fill="none" stroke="#151515" strokeWidth="2.5" strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={kx} y2={ky} stroke="#151515" strokeWidth="1" strokeDasharray="2 3" />
          <circle cx={cx} cy={cy} r="3" fill="#151515" />
          <circle cx={kx} cy={ky} r="9" fill="#EDF25C" stroke="#151515" strokeWidth="2" />
        </svg>
        <div {...stylex.props(styles.readout)}>
          <span aria-hidden="true" {...stylex.props(styles.fig)}>
            {main}
            {tail ? <span {...stylex.props(styles.figTail)}>{tail}</span> : null}
            {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
          </span>
          {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
        </div>
      </div>
    </section>
  )
}

const styles = stylex.create({
  panel: {
    minWidth: 0,
    boxSizing: "border-box",
    backgroundColor: "#FFFFFF",
    borderRadius: { default: 28, [PHONE]: 22 },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E1E2E4",
    padding: { default: 22, [PHONE]: 18 },
    color: "#151515",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 4, marginBottom: 16 },
  title: { margin: 0, fontSize: { default: 22, [PHONE]: 20 }, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.15 },
  rest: { color: "#9A9DA2" },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5F6267" },
  body: { display: "grid", justifyItems: "center", gap: 6 },
  svg: { display: "block", width: "100%", maxWidth: 260, height: "auto", overflow: "visible" },
  readout: { display: "grid", justifyItems: "center", gap: 6, marginTop: 2, textAlign: "center" },
  fig: {
    display: "inline-flex",
    alignItems: "baseline",
    fontSize: 34,
    fontWeight: 300,
    letterSpacing: "-0.04em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  figTail: { fontSize: "0.5em", color: "#5F6267", letterSpacing: "-0.01em", marginLeft: "0.04em" },
  unit: { fontSize: 13, fontWeight: 600, letterSpacing: 0, color: "#5F6267", marginLeft: 6 },
  caption: { margin: 0, fontSize: 13, fontWeight: 600, color: "#5F6267" },
})
