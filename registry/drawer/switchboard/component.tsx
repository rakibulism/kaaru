"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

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

  const sheet = (
    <div {...stylex.props(styles.inner)}>
      {modal ? <span aria-hidden {...stylex.props(styles.grabber)} /> : null}
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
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
        <dl {...stylex.props(styles.rows)}>
          {rows.map((r) => (
            <Row key={r.id} row={r} />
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
      <div role="region" aria-labelledby={titleId} {...stylex.props(styles.sheet, styles.inline)}>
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
      {...stylex.props(styles.sheet, styles.modal)}
    >
      {sheet}
    </dialog>
  )
}

function Row({ row }: { row: DrawerRow }) {
  const tone = row.tone ?? "neutral"
  return (
    <div {...stylex.props(styles.row)}>
      <dt {...stylex.props(styles.rowLabel)}>
        <span aria-hidden {...stylex.props(styles.lamp, styles[tone])} />
        {row.label}
      </dt>
      <dd {...stylex.props(styles.rowValue, tone === "critical" && styles.textBad, tone === "warning" && styles.textWarn)}>{row.value}</dd>
    </div>
  )
}

const enter = stylex.keyframes({ from: { transform: "translateX(24px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })
const rise = stylex.keyframes({ from: { transform: "translateY(100%)" }, to: { transform: "none" } })
const PHONE = "@media (max-width: 600px)"

const styles = stylex.create({
  sheet: {
    boxSizing: "border-box",
    padding: 0,
    backgroundColor: "#1B2224",
    backgroundImage: "linear-gradient(165deg, rgba(255,255,255,0.04), rgba(255,255,255,0) 50%)",
    color: "#F2F4F3",
    fontFamily: "inherit",
    borderWidth: 0,
    outline: "none",
  },
  inline: {
    width: "min(440px, 100%)",
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.08)",
  },
  modal: {
    position: "fixed",
    margin: 0,
    inset: { default: "0 0 0 auto", [PHONE]: "auto 0 0 0" },
    width: { default: "min(440px, 100vw)", [PHONE]: "100%" },
    maxWidth: "100vw",
    height: { default: "100dvh", [PHONE]: "auto" },
    maxHeight: { default: "100dvh", [PHONE]: "88dvh" },
    borderTopLeftRadius: { default: 0, [PHONE]: 24 },
    borderTopRightRadius: { default: 0, [PHONE]: 24 },
    borderLeftWidth: { default: 1, [PHONE]: 0 },
    borderTopWidth: { default: 0, [PHONE]: 1 },
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.08)",
    animationName: { default: enter, [PHONE]: rise },
    animationDuration: { default: "220ms", [PHONE]: "320ms" },
    animationTimingFunction: { default: "ease-out", [PHONE]: "cubic-bezier(0.32, 0.72, 0, 1)" },
    "::backdrop": { backgroundColor: "rgba(4,8,10,0.6)" },
  },
  // Layout lives here, not on the <dialog>, so a closed dialog stays hidden.
  inner: { display: "flex", flexDirection: "column", height: "100%", minHeight: 0 },
  grabber: { display: { default: "none", [PHONE]: "block" }, alignSelf: "center", width: 38, height: 5, marginTop: 8, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.22)", flexShrink: 0 },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
    padding: 20,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(255,255,255,0.05)",
  },
  headText: { display: "grid", gap: 2, minWidth: 0 },
  title: { margin: 0, fontSize: 18, fontWeight: 400 },
  subtitle: { margin: 0, fontSize: 13, color: "#99A8A3" },
  close: {
    display: "inline-grid",
    placeItems: "center",
    width: 40,
    height: 40,
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#2E3739" },
    color: "#F2F4F3",
    cursor: "pointer",
    outlineColor: "#3DDC68",
  },
  body: { flexGrow: 1, overflowY: "auto", padding: 20, display: "grid", alignContent: "start", gap: 14 },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.5, color: "#99A8A3" },
  rows: { display: "grid", gap: 8, margin: 0 },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingBlock: 14,
    paddingInline: 16,
    borderRadius: 16,
    backgroundColor: "#252D2F",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderTopColor: "rgba(255,255,255,0.07)",
  },
  rowLabel: { display: "flex", alignItems: "center", gap: 10, minWidth: 0, fontSize: 14 },
  rowValue: { margin: 0, fontSize: 22, fontWeight: 300, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  textBad: { color: "#FF7A72" },
  textWarn: { color: "#F2B45A" },
  lamp: { width: 8, height: 8, flexShrink: 0, borderRadius: 999 },
  positive: { backgroundColor: "#3DDC68" },
  warning: { backgroundColor: "#F2B45A" },
  critical: { backgroundColor: "#E65753" },
  neutral: { backgroundColor: "#7CC4CC" },
  foot: {
    display: "flex",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
    padding: 20,
    paddingBottom: { default: 20, [PHONE]: "calc(16px + env(safe-area-inset-bottom))" },
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(255,255,255,0.05)",
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 40,
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#3DDC68",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  outline: { backgroundColor: { default: "#2A2C2E", ":hover": "#373739" }, borderTopColor: "rgba(255,255,255,0.07)", color: "#F2F4F3" },
  solid: { backgroundColor: { default: "#F2F4F3", ":hover": "#FFFFFF" }, color: "#14181A", fontWeight: 500 },
})
