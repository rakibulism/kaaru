"use client"

import { useId, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Alert02Icon, Cancel01Icon, Clock01Icon, InformationCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons"

import type { ListItem, ListProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

const GLYPH = { critical: Alert02Icon, warning: Clock01Icon, positive: Tick02Icon, neutral: InformationCircleIcon } as const

export function List({ title, subtitle, items, action, onAction, onItemAction }: ListProps) {
  const id = useId()
  const [dismissed, setDismissed] = useState<string[]>([])
  const shown = items.filter((i) => !dismissed.includes(i.id))

  return (
    <section aria-labelledby={id} {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 id={id} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.button, styles.outline)}>
            {action}
          </button>
        ) : null}
      </header>
      {shown.length === 0 ? (
        <div {...stylex.props(styles.empty)}>
          <HugeiconsIcon icon={Tick02Icon} size={20} strokeWidth={1.6} aria-hidden />
          <p {...stylex.props(styles.emptyText)}>All clear.</p>
          <button type="button" onClick={() => setDismissed([])} {...stylex.props(styles.button, styles.ghost)}>
            Show dismissed
          </button>
        </div>
      ) : (
        <ul {...stylex.props(styles.list)}>
          {shown.map((item) => (
            <Row key={item.id} item={item} onAction={onItemAction} onDismiss={() => setDismissed((d) => [...d, item.id])} />
          ))}
        </ul>
      )}
    </section>
  )
}

function Row({ item, onAction, onDismiss }: { item: ListItem; onAction?: (id: string) => void; onDismiss: () => void }) {
  const tone = item.tone ?? "neutral"
  const urgent = tone === "critical"
  return (
    <li {...stylex.props(styles.row)}>
      <div {...stylex.props(styles.meta)}>
        <span aria-hidden {...stylex.props(styles.glyph, urgent && styles.glyphUrgent)}>
          <HugeiconsIcon icon={GLYPH[tone]} size={13} strokeWidth={1.6} />
        </span>
        <span {...stylex.props(styles.detail, styles.metaText)}>{item.meta}</span>
        {urgent ? <span {...stylex.props(styles.urgent)}>Urgent</span> : null}
        <button type="button" aria-label={`Dismiss: ${item.title}`} title="Dismiss" onClick={onDismiss} {...stylex.props(styles.dismiss)}>
          <HugeiconsIcon icon={Cancel01Icon} size={15} strokeWidth={1.6} aria-hidden />
        </button>
      </div>
      <div {...stylex.props(styles.line)}>
        <p {...stylex.props(styles.itemTitle)}>{item.title}</p>
        {item.value ? <span {...stylex.props(styles.value, urgent && styles.valueUrgent)}>{item.value}</span> : null}
      </div>
      {item.action ? (
        <div {...stylex.props(styles.actions)}>
          <button type="button" onClick={() => onAction?.(item.id)} {...stylex.props(styles.button, urgent ? styles.solid : styles.outline)}>
            {item.action}
          </button>
        </div>
      ) : null}
    </li>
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
    borderRadius: { default: 26, [PHONE]: 24 },
    color: "#15142A",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  headText: { display: "grid", gap: 3, minWidth: 0, flexGrow: 1, flexShrink: 1, flexBasis: 180 },
  title: { margin: 0, fontSize: 18, fontWeight: 450, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#5D5C70" },
  /* A quiet list: hairlines between items, no boxes. Only urgent items earn color. */
  list: { listStyle: "none", margin: 0, marginTop: -6, padding: 0, display: "grid" },
  row: {
    display: "grid",
    gap: 4,
    paddingBlock: 14,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "#ECECF1",
  },
  meta: { display: "flex", alignItems: "center", gap: 8, minHeight: 28, minWidth: 0 },
  glyph: { display: "grid", placeItems: "center", width: 22, height: 22, flexShrink: 0, borderRadius: 999, backgroundColor: "#F1F1F5", color: "#5D5C70" },
  glyphUrgent: { backgroundColor: "#17162B", color: "#FFFFFF" },
  metaText: { minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  urgent: {
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    height: 20,
    paddingInline: 8,
    borderRadius: 999,
    backgroundColor: "#E3EEFD",
    color: "#1D5FD0",
    fontSize: 11,
    fontWeight: 500,
  },
  dismiss: {
    display: "inline-grid",
    placeItems: "center",
    width: { default: 34, [PHONE]: 44 },
    height: { default: 34, [PHONE]: 44 },
    flexShrink: 0,
    marginLeft: "auto",
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#F1F1F5" },
    color: "#5D5C70",
    cursor: "pointer",
    outlineColor: "#1E63E0",
    outlineOffset: 2,
  },
  line: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, minWidth: 0 },
  itemTitle: { margin: 0, fontSize: 15, fontWeight: 500, lineHeight: 1.35, letterSpacing: "-0.005em", minWidth: 0 },
  value: { flexShrink: 0, fontSize: 15, fontWeight: 300, letterSpacing: "-0.01em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  valueUrgent: { color: "#1D5FD0", fontWeight: 500 },
  detail: { fontSize: 12, color: "#5D5C70" },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    height: { default: 34, [PHONE]: 44 },
    paddingInline: { default: 14, [PHONE]: 16 },
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: { default: 13, [PHONE]: 14 },
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    color: "#15142A",
    transform: { default: null, ":active": "scale(.97)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    outlineColor: "#1E63E0",
    outlineOffset: 2,
  },
  actions: { display: "flex", marginTop: 8 },
  solid: { backgroundColor: { default: "#1E63E0", ":hover": "#1A56C4" }, color: "#FFFFFF" },
  outline: { backgroundColor: { default: "#F1F1F5", ":hover": "#E7E7EE" } },
  ghost: { backgroundColor: { default: "transparent", ":hover": "rgba(255,255,255,.6)" }, color: "#2B7A4B" },
  empty: { display: "grid", justifyItems: "start", gap: 8, padding: 16, borderRadius: 18, backgroundColor: "#E3F2E8", fontSize: 13, color: "#2B7A4B" },
  emptyText: { margin: 0 },
})
