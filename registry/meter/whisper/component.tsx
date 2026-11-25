import * as stylex from "@stylexjs/stylex"

import type { MeterProps } from "../_contract"

const TICKS = 50
const num = (n: number) => n.toLocaleString("en-US")

/**
 * A value on a ruler of ticks: ticks up to the value are lit, each mark is a midnight post with its
 * number in a pill, and the value is a dot that turns sky blue once it passes the first mark.
 */
export function Meter({ label, value, max, reading, caption, marks = [] }: MeterProps) {
  const pct = (v: number) => Math.max(0, Math.min(100, (v / (max || 1)) * 100))
  const v = pct(value)
  const over = marks.some((m) => value >= m)
  return (
    <section {...stylex.props(styles.root)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.label)}>{label}</h2>
        <p {...stylex.props(styles.reading)}>{reading}</p>
      </header>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={reading} {...stylex.props(styles.wrap, marks.length > 0 && styles.wrapMarks)}>
        <div aria-hidden {...stylex.props(styles.ticks)}>
          {Array.from({ length: TICKS }, (_, i) => {
            const at = ((i + 0.5) / TICKS) * 100
            return <span key={i} {...stylex.props(styles.tick, i % 5 === 0 && styles.major, at <= v && (over ? styles.litAccent : styles.lit))} />
          })}
          {marks.map((m) => (
            <span key={m} {...stylex.props(styles.post, styles.at(`${pct(m)}%`))}>
              <span {...stylex.props(styles.postLabel, pct(m) > 85 && styles.postLabelEnd, pct(m) < 15 && styles.postLabelStart)}>{num(m)}</span>
            </span>
          ))}
          <span {...stylex.props(styles.marker, over ? styles.markerAccent : styles.markerOk, styles.at(`${v}%`))} />
        </div>
        <div aria-hidden {...stylex.props(styles.scale)}>
          <span>0</span>
          <span>{num(Math.round(max / 2))}</span>
          <span>{num(max)}</span>
        </div>
      </div>
      {caption ? <p {...stylex.props(styles.caption)}>{caption}</p> : null}
    </section>
  )
}

const styles = stylex.create({
  root: {
    display: "grid",
    gap: 12,
    minWidth: 0,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    color: "#15142A",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  label: { margin: 0, fontSize: 14, fontWeight: 400, color: "#5D5C70" },
  reading: { margin: 0, fontSize: 15, fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  wrap: { display: "grid", gap: 6, paddingTop: 8 },
  wrapMarks: { paddingTop: 26 },
  ticks: { position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "space-between", height: 34 },
  tick: { width: 2, height: 18, borderRadius: 999, backgroundColor: "#E7E7EE" },
  major: { height: 26 },
  lit: { backgroundColor: "#15142A" },
  litAccent: { backgroundColor: "#2F7CF6" },
  post: { position: "absolute", bottom: 0, top: -4, width: 3, marginLeft: -1.5, borderRadius: 999, backgroundColor: "#15142A" },
  postLabel: {
    position: "absolute",
    bottom: "100%",
    left: "50%",
    transform: "translate(-50%, -4px)",
    paddingBlock: 2,
    paddingInline: 8,
    borderRadius: 999,
    backgroundColor: "#17162B",
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: 500,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  },
  postLabelEnd: { left: "auto", right: -4, transform: "translateY(-4px)" },
  postLabelStart: { left: -4, transform: "translateY(-4px)" },
  /* The value dot, ringed in the card color with a border, not a shadow. */
  marker: {
    position: "absolute",
    bottom: -10,
    width: 12,
    height: 12,
    marginLeft: -9,
    borderRadius: 999,
    borderWidth: 3,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    boxSizing: "content-box",
  },
  markerOk: { backgroundColor: "#33A065" },
  markerAccent: { backgroundColor: "#2F7CF6" },
  at: (l: string) => ({ left: l }),
  scale: { display: "flex", justifyContent: "space-between", paddingTop: 4, fontSize: 11, color: "#5D5C70", fontVariantNumeric: "tabular-nums" },
  caption: { margin: 0, fontSize: 12, color: "#5D5C70" },
})
