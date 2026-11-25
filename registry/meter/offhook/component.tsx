import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

const DASHES = 24

/**
 * Usage against a limit as a row of pill dashes on a white tile: ink dashes fill up, empty ones
 * stay warm gray. Once the value passes the first mark the fill turns off-hook red. Marks sit as
 * small ink notches under the row.
 */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = Math.max(0, Math.min(1, max ? value / max : 0))
  const on = Math.round(pct * DASHES)
  const hot = marks.length > 0 && value >= Math.min(...marks)
  return (
    <div {...stylex.props(styles.tile)}>
      <div {...stylex.props(styles.top)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.reading)}>{reading}</span>
      </div>
      <div {...stylex.props(styles.rail)}>
        <div
          role="meter"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-valuetext={reading}
          {...stylex.props(styles.row)}
        >
          {Array.from({ length: DASHES }, (_, i) => (
            <span key={i} aria-hidden {...stylex.props(styles.dash, i < on && (hot ? styles.signal : styles.ink))} />
          ))}
        </div>
        {marks.length ? (
          <div aria-hidden {...stylex.props(styles.marks)}>
            {marks.map((m) => (
              <span key={m} {...stylex.props(styles.mark, styles.at(Math.max(0, Math.min(100, (m / max) * 100))))} />
            ))}
          </div>
        ) : null}
      </div>
      {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
    </div>
  )
}

const styles = stylex.create({
  tile: {
    display: "grid",
    gap: 10,
    minWidth: 0,
    padding: 16,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    color: "#141312",
    fontFamily: "inherit",
  },
  top: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, flexWrap: "wrap", fontSize: 14 },
  label: { minWidth: 0 },
  reading: { fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  rail: { display: "grid", gap: 4 },
  row: { display: "flex", gap: 4, height: 20 },
  dash: { flexGrow: 1, flexBasis: 0, minWidth: 2, borderRadius: 999, backgroundColor: "#E1DFD8" },
  ink: { backgroundColor: "#141312" },
  signal: { backgroundColor: "#E1382D" },
  marks: { position: "relative", height: 6 },
  mark: { position: "absolute", top: 0, width: 2, height: 6, marginLeft: -1, borderRadius: 999, backgroundColor: "#141312" },
  at: (pct: number) => ({ left: `${pct.toFixed(2)}%` }),
  caption: { margin: 0, fontSize: 12, color: "#5F5D57" },
})
