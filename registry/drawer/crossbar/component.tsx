"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps } from "../_contract"

/** A white side sheet with a 32px leading edge: title and a gray close circle, a gray lede tile, keyed rows, pill actions. */
export function Drawer({
  open,
  onOpenChange,
  title,
  subtitle,
  lede,
  rows,
  primaryAction,
  secondaryAction,
  onPrimaryAction,
  onSecondaryAction,
  presentation = "modal",
}: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    if (presentation !== "modal") return
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    else if (!open && d.open) d.close()
  }, [open, presentation])

  const sheet = (
    <div {...stylex.props(styles.sheet)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 id={titleId} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        <button type="button" aria-label="Close" title="Close" onClick={() => onOpenChange(false)} {...stylex.props(styles.btn, styles.outline, styles.square)}>
          <HugeiconsIcon icon={Cancel01Icon} size={17} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.lede)}>{lede}</p> : null}
        <ul {...stylex.props(styles.list)}>
          {rows.map((r) => {
            const tone = r.tone ?? "neutral"
            return (
              <li key={r.id} {...stylex.props(styles.row)}>
                <span aria-hidden {...stylex.props(styles.key, styles[tone])} />
                <span {...stylex.props(styles.label)}>{r.label}</span>
                <span {...stylex.props(styles.value, tone === "critical" && styles.flag)}>{r.value}</span>
              </li>
            )
          })}
        </ul>
      </div>
      {primaryAction || secondaryAction ? (
        <footer {...stylex.props(styles.foot)}>
          {secondaryAction ? (
            <button type="button" onClick={() => { onSecondaryAction?.(); onOpenChange(false) }} {...stylex.props(styles.btn, styles.outline)}>
              {secondaryAction}
            </button>
          ) : null}
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.btn, styles.solid)}>
              {primaryAction}
            </button>
          ) : null}
        </footer>
      ) : null}
    </div>
  )

  if (presentation === "inline") {
    if (!open) return null
    return (
      <div role="dialog" aria-labelledby={titleId} {...stylex.props(styles.panel, styles.inline)}>
        {sheet}
      </div>
    )
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault()
        onOpenChange(false)
      }}
      onClose={() => onOpenChange(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false)
      }}
      {...stylex.props(styles.panel, styles.modal)}
    >
      {sheet}
    </dialog>
  )
}

const enter = stylex.keyframes({ from: { transform: "translateX(24px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })

const styles = stylex.create({
  panel: {
    boxSizing: "border-box",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "#FFFFFF",
    color: "#161616",
    fontFamily: "inherit",
  },
  inline: { width: "min(440px, 100%)", borderRadius: 32, overflow: "hidden" },
  modal: {
    position: "fixed",
    insetBlock: 0,
    right: 0,
    left: "auto",
    margin: 0,
    width: "min(440px, 100vw)",
    maxWidth: "100vw",
    height: "100dvh",
    maxHeight: "100dvh",
    borderTopLeftRadius: 32,
    borderBottomLeftRadius: 32,
    animationName: enter,
    animationDuration: "220ms",
    animationTimingFunction: "ease-out",
    "::backdrop": { backgroundColor: "rgba(0,0,0,.5)" },
  },
  // Layout lives on this inner wrapper so a closed <dialog> stays hidden.
  sheet: { display: "flex", flexDirection: "column", height: "100%", minHeight: 0 },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
    paddingBlock: 20,
    paddingInline: 24,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#F2F2F2",
  },
  titles: { display: "grid", gap: 2, minWidth: 0 },
  title: { margin: 0, fontSize: 20, fontWeight: 400 },
  subtitle: { margin: 0, fontSize: 13, color: "#545454" },
  body: { flexGrow: 1, overflowY: "auto", padding: 24, display: "grid", alignContent: "start", gap: 16 },
  lede: { margin: 0, paddingBlock: 14, paddingInline: 18, borderRadius: 24, backgroundColor: "#F6F6F6", fontSize: 14, lineHeight: 1.5 },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 },
  row: {
    display: "grid",
    gridTemplateColumns: "12px minmax(0, 1fr) auto",
    alignItems: "center",
    gap: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#EDEDED",
  },
  key: { width: 8, height: 8, borderRadius: 999 },
  positive: { backgroundColor: "#161616" },
  warning: { backgroundColor: "#9A9A9A" },
  critical: { backgroundColor: "#FF5401" },
  neutral: { backgroundColor: "#BDBDBD" },
  label: { fontSize: 14, minWidth: 0 },
  value: { fontSize: 14, fontWeight: 500, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  flag: { paddingInline: 10, paddingBlock: 2, borderRadius: 999, backgroundColor: "#FF5401", color: "#161616" },
  foot: {
    display: "flex",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
    paddingBlock: 16,
    paddingInline: 24,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#F2F2F2",
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    flexShrink: 0,
    height: 44,
    paddingInline: 20,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#161616",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
  },
  square: { width: 44, paddingInline: 0 },
  outline: { backgroundColor: { default: "#F6F6F6", ":hover": "#ECECEC" }, color: "#161616" },
  solid: { backgroundColor: { default: "#161616", ":hover": "#2E2E2E" }, color: "#FFFFFF" },
})
