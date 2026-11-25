"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"

import type { QuickActionsProps } from "../_contract"

/** White card of round ink buttons with lime icons, each labeled underneath. */
export function QuickActions({ title, subtitle, actions, onAction }: QuickActionsProps) {
  const i = title.indexOf(" ")
  const head = i < 0 ? title : title.slice(0, i)
  const rest = i < 0 ? "" : title.slice(i)
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>
          {head}
          {rest ? <span {...stylex.props(styles.rest)}>{rest}</span> : null}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <ul {...stylex.props(styles.row)}>
        {actions.map((a) => (
          <li key={a.id} {...stylex.props(styles.item)}>
            <button type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.btn)}>
              <span aria-hidden {...stylex.props(styles.circle)}>
                <HugeiconsIcon icon={a.icon} size={22} strokeWidth={1.6} />
              </span>
              <span {...stylex.props(styles.label)}>{a.label}</span>
              {a.description ? <span {...stylex.props(styles.detail)}>{a.description}</span> : null}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "grid",
    gap: 16,
    minWidth: 0,
    padding: 24,
    borderRadius: 28,
    backgroundColor: "#FAFAFA",
    color: "#111214",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, fontSize: 20, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em", textWrap: "balance" },
  rest: { color: "#5D5F66", fontWeight: 500 },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5D5F66" },
  row: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(96px, 1fr))",
    gap: 12,
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  item: { minWidth: 0 },
  btn: {
    boxSizing: "border-box",
    display: "grid",
    justifyItems: "center",
    alignContent: "start",
    gap: 6,
    width: "100%",
    height: "100%",
    paddingBlock: 10,
    paddingInline: 6,
    borderWidth: 0,
    borderRadius: 20,
    backgroundColor: { default: "transparent", ":hover": "#F0F0F1" },
    color: "#111214",
    font: "inherit",
    textAlign: "center",
    cursor: "pointer",
    outlineColor: "#111214",
    outlineOffset: 2,
    transform: { default: null, ":active": "scale(0.96)" },
  },
  circle: {
    display: "grid",
    placeItems: "center",
    width: 56,
    height: 56,
    marginBottom: 4,
    borderRadius: "50%",
    backgroundColor: "#111214",
    color: "#E4F24A",
  },
  label: { fontSize: 13.5, fontWeight: 700, lineHeight: 1.25 },
  detail: { fontSize: 12, lineHeight: 1.3, color: "#5D5F66" },
})
