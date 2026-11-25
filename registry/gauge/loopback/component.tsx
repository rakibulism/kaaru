import * as stylex from "@stylexjs/stylex"

import type { GaugeProps } from "../_contract"

const W = 220
const H = 120
const R = 96
const CX = W / 2
const CY = H - 8

/** A half dial: gray track, a short ink run up to the value and a mint dot where it ends. */
export function Gauge({ title, subtitle, value, max, display, unit, goodAbove, caption }: GaugeProps) {
  const t = Math.max(0, Math.min(1, value / (max || 1)))
  const pt = (f: number) => {
    const a = Math.PI * (1 - f)
    return [CX + R * Math.cos(a), CY - R * Math.sin(a)] as const
  }
  const [sx, sy] = pt(0)
  const [ex, ey] = pt(1)
  const [vx, vy] = pt(t)
  const [rx, ry] = pt(Math.max(0, t - 0.18))
  const good = goodAbove === undefined ? null : value >= goodAbove
  const m = /^([^\d-]*)(-?[\d.,:]+)(.*)$/.exec(display)
  const num = m ? m[2] : display
  const after = [m ? m[3].trim() : "", unit ?? ""].filter(Boolean).join(" ")
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.score)}>
        <div {...stylex.props(styles.wrap)}>
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}: ${display}${unit ? ` ${unit}` : ""} of ${max}`} {...stylex.props(styles.svg)}>
            <path d={`M${sx} ${sy} A${R} ${R} 0 0 1 ${ex} ${ey}`} fill="none" stroke="#ECECEC" strokeWidth={8} strokeLinecap="round" />
            {t > 0 ? <path d={`M${sx} ${sy} A${R} ${R} 0 0 1 ${vx} ${vy}`} fill="none" stroke="#C9C9C9" strokeWidth={8} strokeLinecap="round" /> : null}
            {t > 0 ? <path d={`M${rx} ${ry} A${R} ${R} 0 0 1 ${vx} ${vy}`} fill="none" stroke="#0A0A0A" strokeWidth={8} /> : null}
            {goodAbove !== undefined ? <GoodTick at={Math.max(0, Math.min(1, goodAbove / (max || 1)))} /> : null}
            <circle cx={vx} cy={vy} r={6} fill="#76FB91" stroke="#FFFFFF" strokeWidth={3} />
          </svg>
          <div aria-hidden {...stylex.props(styles.center)}>
            <span {...stylex.props(styles.fig)}>
              {num}
              {after ? <span {...stylex.props(styles.small)}>{after}</span> : null}
            </span>
          </div>
        </div>
        {good !== null ? (
          <span {...stylex.props(styles.badge)}>
            <span aria-hidden {...stylex.props(styles.dot, good ? styles.dotOk : styles.dotWarn)} />
            {good ? "Good" : "Below target"}
          </span>
        ) : null}
      </div>
      {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
    </section>
  )
}

/** A thin ink tick across the track where "good" starts. */
function GoodTick({ at }: { at: number }) {
  const a = Math.PI * (1 - at)
  const x1 = CX + (R - 7) * Math.cos(a)
  const y1 = CY - (R - 7) * Math.sin(a)
  const x2 = CX + (R + 7) * Math.cos(a)
  const y2 = CY - (R + 7) * Math.sin(a)
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0A0A0A" strokeWidth={1.5} strokeLinecap="round" />
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 16,
    width: "100%",
    minWidth: 0,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 2 },
  title: { margin: 0, fontSize: 15, fontWeight: 400 },
  lede: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5A5A5A" },
  score: { display: "grid", justifyItems: "center", gap: 10 },
  wrap: { position: "relative", width: "100%", maxWidth: 260, marginInline: "auto" },
  svg: { display: "block", width: "100%", height: "auto", overflow: "visible" },
  center: { position: "absolute", insetInline: 0, bottom: 0, display: "flex", justifyContent: "center", alignItems: "baseline" },
  fig: { display: "inline-flex", alignItems: "flex-start", fontSize: 52, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  small: { fontSize: "0.38em", fontWeight: 400, letterSpacing: 0, marginTop: "0.12em", marginLeft: "0.12em" },
  badge: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, paddingInline: 10, height: 24, borderRadius: 999, backgroundColor: "#F1F1F1" },
  dot: { width: 7, height: 7, borderRadius: 999, outlineWidth: 1, outlineStyle: "solid", outlineColor: "#0A0A0A" },
  dotOk: { backgroundColor: "#76FB91" },
  dotWarn: { backgroundColor: "#F54E46" },
  caption: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5A5A5A", textAlign: "center" },
})
