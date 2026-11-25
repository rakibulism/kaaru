import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = (v: number) => Math.min(100, Math.max(0, (v / (max || 1)) * 100))
  const at = pct(value)
  const over = marks.some((m) => value >= m)
  return (
    <section {...stylex.props(styles.root)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.label)}>{label}</h2>
        <span {...stylex.props(styles.reading)}>{reading}</span>
      </header>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(styles.track)}>
        <span {...stylex.props(styles.fill, over && styles.fillWarn, styles.width(at))} />
        {Array.from({ length: 13 }, (_, i) => (
          <span key={i} {...stylex.props(styles.tick, styles.left((i / 12) * 100), i % 3 === 0 && styles.tickMajor)} />
        ))}
        {marks.map((m) => (
          <span key={m} {...stylex.props(styles.mark, styles.left(pct(m)))} />
        ))}
        <span {...stylex.props(styles.marker, styles.left(at))} />
      </div>
      <div {...stylex.props(styles.scale)} aria-hidden>
        <span>0</span>
        {caption ? <span {...stylex.props(styles.caption)}>{caption}</span> : null}
        <span>{new Intl.NumberFormat("en-US", { notation: "compact" }).format(max)}</span>
      </div>
    </section>
  )
}

const styles = stylex.create({
  root: {
    display: "grid",
    gap: 8,
    minWidth: 0,
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#252D2F",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderTopColor: "rgba(255,255,255,0.07)",
    color: "#F2F4F3",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  label: { margin: 0, fontSize: 13, fontWeight: 400, color: "#99A8A3" },
  reading: { fontSize: 15, fontVariantNumeric: "tabular-nums" },
  track: { position: "relative", height: 22, borderRadius: 6, backgroundColor: "#081014" },
  fill: {
    position: "absolute",
    top: 8,
    height: 6,
    left: 0,
    borderRadius: 999,
    backgroundImage: "linear-gradient(90deg, rgba(79,191,143,0.35), #4FBF8F)",
    transitionProperty: "width",
    transitionDuration: "400ms",
  },
  fillWarn: { backgroundImage: "linear-gradient(90deg, #4FBF8F, #F2B45A)" },
  tick: { position: "absolute", bottom: 0, width: 1, height: 4, backgroundColor: "rgba(255,255,255,0.15)" },
  tickMajor: { height: 7 },
  mark: { position: "absolute", top: 3, bottom: 3, width: 2, marginLeft: -1, borderRadius: 1, backgroundColor: "#F2B45A" },
  marker: { position: "absolute", top: -3, bottom: -3, width: 3, marginLeft: -1.5, borderRadius: 2, backgroundColor: "#F2F4F3" },
  width: (v: number) => ({ width: `${v}%` }),
  left: (v: number) => ({ left: `${v}%` }),
  scale: { display: "flex", justifyContent: "space-between", gap: 8, fontSize: 11, color: "#99A8A3", fontVariantNumeric: "tabular-nums" },
  caption: { color: "#F2F4F3", textAlign: "center" },
})
