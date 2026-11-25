"use client"

import * as stylex from "@stylexjs/stylex"

import type { ListProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * A dotted vertical stepper on frosted glass: each item is a step on a dotted spine. Critical steps get
 * a hot-pink node and a black chip; the rest a hairline chip.
 */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  const cut = title.indexOf(" ")
  const first = cut < 0 ? title : title.slice(0, cut)
  const rest = cut < 0 ? "" : title.slice(cut + 1)
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>
            <span>{first}</span>
            {rest ? <span {...stylex.props(styles.second)}> {rest}</span> : null}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.button)}>
            {action}
          </button>
        ) : null}
      </header>
      <ol {...stylex.props(styles.steps)}>
        {items.map((it) => {
          const tone = it.tone ?? "neutral"
          const urgent = tone === "critical"
          return (
            <li key={it.id} {...stylex.props(styles.step)}>
              <span aria-hidden {...stylex.props(styles.node, nodes[tone])} />
              <div {...stylex.props(styles.body)}>
                <div {...stylex.props(styles.headRow)}>
                  <p {...stylex.props(styles.itemTitle)}>{it.title}</p>
                  {it.value ? <span {...stylex.props(styles.chip, urgent && styles.chipOn)}>{it.value}</span> : null}
                </div>
                <p {...stylex.props(styles.detail)}>{it.meta}</p>
                {it.action ? (
                  <div {...stylex.props(styles.foot)}>
                    <button type="button" onClick={() => onItemAction?.(it.id)} {...stylex.props(styles.button)}>
                      {it.action}
                    </button>
                  </div>
                ) : null}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

const nodes = stylex.create({
  critical: { backgroundColor: "#F24C92", borderColor: "#F24C92", outlineWidth: 4, outlineStyle: "solid", outlineColor: "rgba(242,76,146,.18)" },
  warning: { backgroundColor: "#FFF35E" },
  positive: { backgroundColor: "#141316" },
  neutral: {},
})

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    boxSizing: "border-box",
    padding: { default: 24, [PHONE]: 20 },
    borderRadius: 22,
    overflow: "hidden",
    color: "#141316",
    fontFamily: "inherit",
    backgroundColor: "rgba(255,255,255,.62)",
    backdropFilter: "blur(24px) saturate(140%)",
    WebkitBackdropFilter: "blur(24px) saturate(140%)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.9)",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  text: { display: "grid", gap: 6, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, display: "grid", fontSize: { default: 22, [PHONE]: 21 }, fontWeight: 400, lineHeight: 1.08, letterSpacing: "-0.01em" },
  second: { color: "#66626C" },
  lede: { margin: 0, fontSize: 13, color: "#66626C", lineHeight: 1.4 },
  button: {
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    height: { default: 34, [PHONE]: 44 },
    paddingInline: 14,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#D6D2DA",
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "rgba(20,19,22,.05)" },
    color: "#141316",
    font: "inherit",
    fontSize: { default: 13, [PHONE]: 15 },
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#D42E74",
    outlineOffset: 3,
  },
  steps: { margin: 0, padding: 0, listStyle: "none", position: "relative", display: "grid" },
  step: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: "18px minmax(0, 1fr)",
    gap: 14,
    paddingBottom: 18,
    backgroundImage: { default: "radial-gradient(circle, #A7A3AD 1px, transparent 1.3px)", ":last-child": "none" },
    backgroundSize: "2px 6px",
    backgroundRepeat: "repeat-y",
    backgroundPosition: "8px 22px",
  },
  node: {
    width: 10,
    height: 10,
    boxSizing: "border-box",
    marginTop: 7,
    marginLeft: 4,
    borderRadius: 999,
    borderWidth: 1.5,
    borderStyle: "solid",
    borderColor: "#141316",
    backgroundColor: "#ECE9EE",
  },
  body: { display: "grid", gap: 6, minWidth: 0 },
  headRow: { display: "flex", alignItems: "flex-start", gap: 10, minWidth: 0 },
  itemTitle: { margin: 0, fontSize: 16, fontWeight: 500, lineHeight: 1.35, flexGrow: 1, minWidth: 0 },
  chip: {
    flexShrink: 0,
    height: 24,
    display: "inline-flex",
    alignItems: "center",
    paddingInline: 10,
    boxSizing: "border-box",
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#D6D2DA",
    fontSize: 12,
    color: "#66626C",
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  chipOn: { backgroundColor: "#141316", borderColor: "#141316", color: "#FFFFFF" },
  detail: { margin: 0, fontSize: 14, color: "#66626C", lineHeight: 1.45 },
  foot: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10, marginTop: 4 },
})
