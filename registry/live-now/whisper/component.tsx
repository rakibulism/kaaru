import { useId } from "react"
import * as stylex from "@stylexjs/stylex"

import type { LiveItem, LiveNowProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

export function LiveNow({ title, subtitle, items }: LiveNowProps) {
  const id = useId()
  return (
    <section aria-labelledby={id} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 id={id} {...stylex.props(styles.title)}>
            <span aria-hidden {...stylex.props(styles.pulse)} />
            {title}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        <span {...stylex.props(styles.tag)}>
          <span aria-hidden {...stylex.props(styles.tagDot)} />
          Live
        </span>
      </header>
      <ul {...stylex.props(styles.grid)}>
        {items.map((it) => (
          <Tile key={it.id} item={it} />
        ))}
      </ul>
    </section>
  )
}

function Tile({ item }: { item: LiveItem }) {
  const tone = item.tone ?? "neutral"
  const values = item.trend ?? []
  const max = Math.max(1, ...values)
  const last = values.length - 1
  return (
    <li {...stylex.props(styles.tile)}>
      <span {...stylex.props(styles.label)}>
        <span aria-hidden {...stylex.props(styles.dot, styles[`dot_${tone}`])} />
        {item.label}
      </span>
      <span {...stylex.props(styles.value)}>
        {item.value}
        {item.unit ? <span {...stylex.props(styles.unit)}>{item.unit}</span> : null}
      </span>
      {values.length > 1 ? (
        <span aria-hidden {...stylex.props(styles.stems)}>
          {values.map((v, i) => (
            <span key={i} {...stylex.props(styles.stem, i === last && styles[`stem_${tone}`], styles.stemH(Math.max(12, (v / max) * 100)))} />
          ))}
        </span>
      ) : (
        <span aria-hidden {...stylex.props(styles.stems)} />
      )}
    </li>
  )
}

const breathe = stylex.keyframes({ "0%, 100%": { opacity: 1, transform: "scale(1)" }, "50%": { opacity: 0.45, transform: "scale(.8)" } })

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#17162B",
    borderRadius: { default: 26, [PHONE]: 24 },
    color: "#FFFFFF",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 },
  headText: { display: "grid", gap: 3, minWidth: 0 },
  title: { display: "flex", alignItems: "center", gap: 9, margin: 0, fontSize: 18, fontWeight: 450, letterSpacing: "-0.01em" },
  pulse: { width: 8, height: 8, flexShrink: 0, borderRadius: 999, backgroundColor: "#5FD08E", animationName: breathe, animationDuration: "2s", animationIterationCount: "infinite" },
  lede: { margin: 0, fontSize: 13, color: "#A9A8C2" },
  tag: {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    flexShrink: 0,
    height: 22,
    paddingInline: 9,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    color: "#17162B",
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.01em",
  },
  tagDot: { width: 6, height: 6, borderRadius: 999, backgroundColor: "#33A065", animationName: breathe, animationDuration: "2s", animationIterationCount: "infinite" },
  grid: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))",
    gap: 8,
  },
  tile: { display: "grid", alignContent: "space-between", gap: 10, minWidth: 0, padding: 14, borderRadius: 18, backgroundColor: "#22213A" },
  label: { display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "#A9A8C2", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  dot: { width: 8, height: 8, flexShrink: 0, borderRadius: 999, boxSizing: "border-box" },
  dot_positive: { backgroundColor: "#5FD08E" },
  dot_warning: { backgroundColor: "#F2B85A" },
  dot_critical: { backgroundColor: "#7DB6FF" },
  dot_neutral: { borderWidth: 2, borderStyle: "solid", borderColor: "#8C8BA3" },
  value: { display: "flex", alignItems: "baseline", gap: 6, fontSize: 38, fontWeight: 300, letterSpacing: "-0.04em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  unit: { fontSize: 13, fontWeight: 400, letterSpacing: 0, color: "#A9A8C2" },
  stems: { display: "flex", alignItems: "flex-end", gap: 3, height: 24 },
  stem: { flex: "1 1 0", maxWidth: 4, borderRadius: 999, backgroundColor: "#FFFFFF", opacity: 0.28 },
  stem_positive: { backgroundColor: "#5FD08E", opacity: 1 },
  stem_warning: { backgroundColor: "#F2B85A", opacity: 1 },
  stem_critical: { backgroundColor: "#7DB6FF", opacity: 1 },
  stem_neutral: { opacity: 0.9 },
  stemH: (h: number) => ({ height: `${h}%` }),
})
