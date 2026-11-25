"use client"

import * as stylex from "@stylexjs/stylex"

import type { ListItem, ListProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
type Tone = NonNullable<ListItem["tone"]>
const TONE_WORD: Record<Tone, string> = { positive: "On target", warning: "Watch", critical: "Over target", neutral: "Info" }

/** Capsule rows on a white card. The first critical item gets the dark green-into-orange row. */
export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>
            <span aria-hidden {...stylex.props(styles.square)} />
            {title}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.btn)}>
            {action}
          </button>
        ) : null}
      </header>
      <ul {...stylex.props(styles.list)}>
        {items.map((it, i) => {
          const tone: Tone = it.tone ?? "neutral"
          const urgent = i === 0 && tone === "critical"
          return (
            <li key={it.id} {...stylex.props(styles.row, !!it.action && styles.rowWithAction, urgent && styles.urgent)}>
              <div {...stylex.props(styles.meta)}>
                <span {...stylex.props(styles.badge, styles[tone], urgent && styles.onColor)}>
                  <span aria-hidden {...stylex.props(styles.dot, tone === "warning" && styles.ring, tone === "critical" && styles.sq)} />
                  {TONE_WORD[tone]}
                </span>
                <span {...stylex.props(styles.where, urgent && styles.whereUrgent)}>{it.meta}</span>
              </div>
              <p {...stylex.props(styles.rowTitle)}>{it.title}</p>
              {it.value ? <span {...stylex.props(styles.value)}>{it.value}</span> : null}
              {it.action ? (
                <button type="button" onClick={() => onItemAction?.(it.id)} {...stylex.props(styles.btn, styles.rowBtn, urgent && styles.rowBtnUrgent)}>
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

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: { default: 22, [PHONE]: 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    color: "#1B1A1D",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  text: { display: "grid", gap: 4, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, display: "flex", alignItems: "center", gap: 10, fontSize: 16, fontWeight: 400, letterSpacing: "-0.01em" },
  square: { width: 16, height: 16, flexShrink: 0, borderRadius: 5, backgroundColor: "#FF6A00" },
  lede: { margin: 0, fontSize: 13, color: "#6B6B70", paddingLeft: 26 },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    height: { default: 34, [PHONE]: 44 },
    paddingInline: { default: 14, [PHONE]: 16 },
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E4E4E6",
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F2F2F3" },
    color: "#1B1A1D",
    font: "inherit",
    fontSize: { default: 13, [PHONE]: 14 },
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#FF6A00",
    outlineOffset: 3,
    transform: { default: null, ":active": "scale(.97)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
  },
  list: { display: "grid", gap: 8, listStyle: "none", margin: 0, padding: 0 },
  row: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) auto",
    columnGap: 16,
    rowGap: 6,
    alignItems: "center",
    paddingBlock: 14,
    paddingInline: 16,
    borderRadius: 20,
    backgroundColor: "#F2F2F3",
    color: "#1B1A1D",
  },
  rowWithAction: { gridTemplateColumns: { default: "minmax(0, 1fr) auto auto", [PHONE]: "minmax(0, 1fr) auto" } },
  // Desktop: the action sits at the row's right edge, across its lines; phones put it under the text.
  rowBtn: {
    gridColumn: { default: "3", [PHONE]: "1 / -1" },
    gridRow: { default: "1 / span 2", [PHONE]: "auto" },
    alignSelf: "center",
    justifySelf: "start",
    marginTop: { default: 0, [PHONE]: 4 },
  },
  rowBtnUrgent: { borderColor: "transparent", backgroundColor: { default: "#FFFFFF", ":hover": "#E6E6E8" }, color: "#1B1A1D", outlineColor: "#FFFFFF" },
  urgent: {
    backgroundColor: "#1F4436",
    backgroundImage: "linear-gradient(110deg, #1F4436 0%, #1F4436 30%, #B4500C 100%)",
    color: "#FFFFFF",
  },
  meta: { gridColumn: "1", display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", minWidth: 0 },
  where: { fontSize: 12, color: "#6B6B70", minWidth: 0 },
  whereUrgent: { color: "#D9D9DC" },
  rowTitle: { margin: 0, gridColumn: "1", fontSize: 15, fontWeight: 500, letterSpacing: "-0.01em" },
  value: {
    gridColumn: "2",
    gridRow: "1 / span 2",
    alignSelf: "center",
    fontSize: { default: 22, [PHONE]: 18 },
    fontWeight: 300,
    letterSpacing: "-0.03em",
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  badge: { display: "inline-flex", alignItems: "center", gap: 6, height: 24, paddingInline: 10, borderRadius: 999, fontSize: 12, fontWeight: 500, whiteSpace: "nowrap" },
  positive: { color: "#276B4D", backgroundColor: "#E6F2EC" },
  warning: { color: "#8A5A00", backgroundColor: "#FBF0DA" },
  critical: { color: "#C62D1F", backgroundColor: "#FCE6E3" },
  neutral: { color: "#6B6B70", backgroundColor: "#FFFFFF" },
  onColor: { color: "#1B1A1D", backgroundColor: "#FFFFFF" },
  dot: { width: 8, height: 8, flexShrink: 0, borderRadius: 999, backgroundColor: "currentColor" },
  ring: { backgroundColor: "transparent", borderWidth: 2, borderStyle: "solid", borderColor: "currentColor" },
  sq: { borderRadius: 2 },
})
