"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

const PHONE = "@media (max-width: 560px)"

/** A near-black side panel: metric tiles in charcoal, white pill actions. A bottom sheet on phones. */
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
  const modal = presentation === "modal"

  useEffect(() => {
    if (!modal) return
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    else if (!open && d.open) d.close()
  }, [open, modal])

  const panel = (
    <div {...stylex.props(styles.inner)}>
      {modal ? <span aria-hidden {...stylex.props(styles.grabber)} /> : null}
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 id={titleId} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        <button type="button" aria-label="Close" title="Close" onClick={() => onOpenChange(false)} {...stylex.props(styles.close)}>
          <HugeiconsIcon icon={Cancel01Icon} size={17} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.lede)}>{lede}</p> : null}
        <dl {...stylex.props(styles.metrics)}>
          {rows.map((r) => (
            <Metric key={r.id} row={r} />
          ))}
        </dl>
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

  if (!modal) {
    if (!open) return null
    return (
      <section aria-labelledby={titleId} {...stylex.props(styles.inline)}>
        {panel}
      </section>
    )
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={() => onOpenChange(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false)
      }}
      {...stylex.props(styles.dialog)}
    >
      {panel}
    </dialog>
  )
}

function Metric({ row }: { row: DrawerRow }) {
  return (
    <div {...stylex.props(styles.metric)}>
      <dt {...stylex.props(styles.mLabel)}>{row.label}</dt>
      <dd {...stylex.props(styles.mValue, row.tone === "critical" && styles.bad, row.tone === "warning" && styles.warn, row.tone === "positive" && styles.good)}>{row.value}</dd>
    </div>
  )
}

const enter = stylex.keyframes({ from: { transform: "translateX(24px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })
const rise = stylex.keyframes({ from: { transform: "translateY(100%)" }, to: { transform: "none" } })

const styles = stylex.create({
  dialog: {
    position: "fixed",
    inset: { default: "0 0 0 auto", [PHONE]: "auto 0 0 0" },
    margin: 0,
    padding: 0,
    width: { default: "min(460px, 100vw)", [PHONE]: "100%" },
    maxWidth: "100vw",
    height: { default: "100dvh", [PHONE]: "auto" },
    maxHeight: { default: "100dvh", [PHONE]: "calc(100dvh - 24px)" },
    borderWidth: 0,
    borderLeftWidth: { default: 1, [PHONE]: 0 },
    borderTopWidth: { default: 0, [PHONE]: 1 },
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.06)",
    borderTopLeftRadius: { default: 0, [PHONE]: 28 },
    borderTopRightRadius: { default: 0, [PHONE]: 28 },
    backgroundColor: "#1b1b1b",
    color: "#ffffff",
    fontFamily: "inherit",
    overflow: "hidden",
    animationName: { default: enter, [PHONE]: rise },
    animationDuration: { default: "220ms", [PHONE]: "340ms" },
    animationTimingFunction: { default: "ease-out", [PHONE]: "cubic-bezier(0.32, 0.72, 0, 1)" },
    "::backdrop": { backgroundColor: "rgba(0,0,0,0.6)" },
  },
  inline: {
    width: "100%",
    maxWidth: 460,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.06)",
    borderRadius: 28,
    backgroundColor: "#1b1b1b",
    color: "#ffffff",
    fontFamily: "inherit",
    overflow: "hidden",
  },
  inner: { display: "flex", flexDirection: "column", height: "100%", maxHeight: "inherit", minHeight: 0 },
  grabber: { display: { default: "none", [PHONE]: "block" }, alignSelf: "center", flexShrink: 0, width: 40, height: 5, marginTop: 8, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.22)" },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, padding: 20, borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "rgba(255,255,255,0.06)" },
  titles: { display: "grid", gap: 2, minWidth: 0 },
  title: { margin: 0, fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em" },
  subtitle: { margin: 0, fontSize: 13, color: "#9e9e9e" },
  close: {
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#2c2c2c" },
    color: "#9e9e9e",
    cursor: "pointer",
    outlineColor: "#d7ff00",
    outlineOffset: 2,
  },
  body: { flexGrow: 1, overflowY: "auto", padding: 20, display: "grid", alignContent: "start", gap: 16 },
  lede: { margin: 0, fontSize: 14, lineHeight: 1.5, color: "#9e9e9e" },
  metrics: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 8, margin: 0 },
  metric: { display: "grid", gap: 2, padding: 12, borderRadius: 20, backgroundColor: "#2c2c2c", borderWidth: 1, borderStyle: "solid", borderColor: "rgba(255,255,255,0.04)" },
  mLabel: { fontSize: 12, color: "#9e9e9e" },
  mValue: { margin: 0, fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" },
  bad: { color: "#ff7a6b" },
  warn: { color: "#ffc247" },
  good: { color: "#d7ff00" },
  foot: {
    display: { default: "flex", [PHONE]: "grid" },
    gridAutoFlow: "column",
    gridAutoColumns: "1fr",
    justifyContent: "flex-end",
    gap: 8,
    padding: 20,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(255,255,255,0.06)",
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 44,
    paddingInline: 20,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#d7ff00",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  solid: { backgroundColor: { default: "#ffffff", ":hover": "#e6e6e6" }, color: "#111111" },
  outline: { backgroundColor: { default: "#333333", ":hover": "#404040" }, color: "#ffffff" },
})
