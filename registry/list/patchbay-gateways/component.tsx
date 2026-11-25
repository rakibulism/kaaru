"use client"

import * as stylex from "@stylexjs/stylex"

import type { ListProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * Status rows on frosted glass: a small hollow ring per healthy item, a hot-pink dot with a soft ring
 * for critical ones, the name over a gray detail line, and the reading right-aligned.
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
      <ul {...stylex.props(styles.list)}>
        {items.map((it) => {
          const tone = it.tone ?? "neutral"
          return (
            <li key={it.id} {...stylex.props(styles.row, !!it.action && styles.rowWithAction)}>
              <span aria-hidden {...stylex.props(styles.status, status[tone])} />
              <span {...stylex.props(styles.name)}>
                <span {...stylex.props(styles.strong)}>{it.title}</span>
                <span {...stylex.props(styles.muted)}>{it.meta}</span>
              </span>
              {it.value ? <span {...stylex.props(styles.strong, styles.metric, tone === "critical" && styles.down, tone === "warning" && styles.warn)}>{it.value}</span> : <span />}
              {it.action ? (
                <button type="button" onClick={() => onItemAction?.(it.id)} {...stylex.props(styles.button, styles.rowButton)}>
                  {it.action}
                </button>
              ) : null}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const status = stylex.create({
  critical: { width: 10, height: 10, borderWidth: 0, backgroundColor: "#F24C92", outlineWidth: 4, outlineStyle: "solid", outlineColor: "rgba(242,76,146,.18)" },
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
  list: { margin: 0, padding: 0, listStyle: "none", display: "grid" },
  row: {
    display: "grid",
    gridTemplateColumns: "auto minmax(0, 1fr) auto",
    alignItems: "center",
    gap: 12,
    minHeight: 56,
    paddingBlock: 8,
    paddingInline: 10,
    marginInline: -10,
    borderRadius: 12,
    backgroundColor: { default: "transparent", ":hover": "rgba(20,19,22,.05)" },
  },
  rowWithAction: { gridTemplateColumns: { default: "auto minmax(0, 1fr) auto auto", "@media (max-width: 599px)": "auto minmax(0, 1fr) auto" } },
  // Phones: the button drops under the name so the name keeps its width.
  rowButton: { gridColumn: { default: "auto", "@media (max-width: 599px)": "2 / -1" }, justifySelf: { default: "auto", "@media (max-width: 599px)": "start" } },
  status: { width: 8, height: 8, boxSizing: "border-box", borderRadius: 999, borderWidth: 1.5, borderStyle: "solid", borderColor: "#141316" },
  name: { display: "grid", gap: 2, minWidth: 0 },
  strong: { fontSize: 15, fontWeight: 400, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  metric: { textAlign: "right", fontVariantNumeric: "tabular-nums" },
  down: { color: "#D42E74", fontWeight: 500 },
  warn: { color: "#C2332E" },
  muted: { fontSize: 12, color: "#66626C", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
})
