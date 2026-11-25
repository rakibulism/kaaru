import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

/** Usage against a limit as a warm capacity bar: yellow, orange, coral across the whole track. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  const hot = pct >= 80
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.head)}>
        <span {...stylex.props(styles.name)}>{label}</span>
        <span {...stylex.props(styles.reading)}>{reading}</span>
      </div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(styles.track)}>
        <span {...stylex.props(styles.bar, styles.w(`${pct}%`, pct > 0 ? `${(100 / pct) * 100}% 100%` : "100% 100%"))} />
        {marks.map((m) => (
          <span key={m} aria-hidden {...stylex.props(styles.mark, styles.at(`${Math.max(0, Math.min(100, (m / max) * 100))}%`))} />
        ))}
      </div>
      {caption || hot ? (
        <p {...stylex.props(styles.foot)}>
          {hot ? <span {...stylex.props(styles.hot)}>{pct.toFixed(0)}% used</span> : null}
          {caption}
        </p>
      ) : null}
    </div>
  )
}

const styles = stylex.create({
  root: { display: "grid", gap: 7, minWidth: 0, color: "#111111", fontFamily: "inherit" },
  head: { display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", fontSize: 14 },
  name: { fontWeight: 500 },
  reading: { color: "#696969", fontVariantNumeric: "tabular-nums" },
  track: { position: "relative", height: 10, borderRadius: 999, backgroundColor: "#E7E7E3", overflow: "hidden" },
  bar: {
    position: "absolute",
    insetBlock: 0,
    left: 0,
    borderRadius: 999,
    backgroundImage: "linear-gradient(90deg, #FDD63E, #FBA94C 60%, #E9675A)",
    backgroundRepeat: "no-repeat",
  },
  w: (w: string, size: string) => ({ width: w, backgroundSize: size }),
  mark: { position: "absolute", insetBlock: 0, width: 2, backgroundColor: "#FFFFFF" },
  at: (l: string) => ({ left: l }),
  foot: { display: "flex", alignItems: "center", gap: 8, margin: 0, fontSize: 12, color: "#696969" },
  hot: {
    display: "inline-flex",
    alignItems: "center",
    height: 22,
    paddingInline: 8,
    borderRadius: 999,
    backgroundColor: "#FBA94C",
    color: "#111111",
    fontWeight: 600,
  },
})
