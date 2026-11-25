import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

const WARN_AT = 0.8

/** A light-gray tile around a line-art ring: the used arc in ink (coral past 80%), a lime knob, the percent in the middle. */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const share = value / (max || 1)
  const t = Math.max(0, Math.min(1, share))
  const r = 52
  const c = 2 * Math.PI * r
  const angle = (f: number) => -Math.PI / 2 + f * 2 * Math.PI
  const a = angle(t)
  const warn = share >= WARN_AT
  const pct = (share * 100).toFixed(1)
  const [whole, dec] = pct.split(".")

  return (
    <div {...stylex.props(styles.tile)}>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={reading}
        {...stylex.props(styles.ringWrap)}
      >
        <svg width={132} height={132} viewBox="0 0 132 132" aria-hidden="true">
          <circle cx="66" cy="66" r="62" fill="none" stroke="#E6E7E9" strokeDasharray="1 4" />
          <circle cx="66" cy="66" r="40" fill="none" stroke="#E1E2E4" />
          <circle cx="66" cy="66" r={r} fill="none" stroke="#E1E2E4" strokeWidth="6" />
          <circle
            cx="66"
            cy="66"
            r={r}
            fill="none"
            stroke={warn ? "#DB4A2F" : "#151515"}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${(c * t).toFixed(2)} ${c.toFixed(2)}`}
            transform="rotate(-90 66 66)"
          />
          {marks.map((m) => {
            const ma = angle(Math.max(0, Math.min(1, m / (max || 1))))
            return (
              <line
                key={m}
                x1={(66 + Math.cos(ma) * 44).toFixed(2)}
                y1={(66 + Math.sin(ma) * 44).toFixed(2)}
                x2={(66 + Math.cos(ma) * 60).toFixed(2)}
                y2={(66 + Math.sin(ma) * 60).toFixed(2)}
                stroke="#151515"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            )
          })}
          <circle cx={(66 + Math.cos(a) * r).toFixed(2)} cy={(66 + Math.sin(a) * r).toFixed(2)} r="7" fill="#EDF25C" stroke="#151515" strokeWidth="2" />
        </svg>
        <span aria-hidden="true" {...stylex.props(styles.ringPct)}>
          <span {...stylex.props(styles.fig)}>
            {whole}
            <span {...stylex.props(styles.figTail)}>.{dec}%</span>
          </span>
        </span>
      </div>
      <h3 {...stylex.props(styles.label)}>{label}</h3>
      <p {...stylex.props(styles.nums)}>{reading}</p>
      {warn ? (
        <span {...stylex.props(styles.badge)}>
          <span aria-hidden="true" {...stylex.props(styles.badgeDot)} />
          Over 80%
        </span>
      ) : null}
      {caption ? <p {...stylex.props(styles.note)}>{caption}</p> : null}
    </div>
  )
}

const styles = stylex.create({
  tile: {
    display: "grid",
    justifyItems: "center",
    alignContent: "start",
    gap: 6,
    minWidth: 0,
    boxSizing: "border-box",
    padding: 14,
    borderRadius: 22,
    backgroundColor: "#F3F3F4",
    color: "#151515",
    textAlign: "center",
    fontFamily: "inherit",
  },
  ringWrap: { position: "relative", display: "grid", placeItems: "center" },
  ringPct: { position: "absolute", inset: 0, display: "grid", placeItems: "center" },
  fig: {
    display: "inline-flex",
    alignItems: "baseline",
    fontSize: 28,
    fontWeight: 300,
    letterSpacing: "-0.04em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  figTail: { fontSize: "0.5em", color: "#5F6267", letterSpacing: "-0.01em", marginLeft: "0.04em" },
  label: { margin: 0, fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em" },
  nums: { margin: 0, fontSize: 13, color: "#5F6267", fontVariantNumeric: "tabular-nums" },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    paddingBlock: 4,
    paddingInline: 10,
    borderRadius: 999,
    backgroundColor: "#FCEFD9",
    color: "#B66F0A",
    fontSize: 12,
    fontWeight: 600,
    whiteSpace: "nowrap",
  },
  badgeDot: { width: 6, height: 6, borderRadius: 999, backgroundColor: "currentColor" },
  note: { margin: 0, fontSize: 12, lineHeight: 1.35, color: "#5F6267" },
})
