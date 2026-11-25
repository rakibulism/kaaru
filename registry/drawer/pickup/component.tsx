"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps } from "../_contract"

/** The navy focus layer: a deep blue panel that fades down from a lighter top, translucent rows and an orange action. */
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

  const body = (
    <div {...stylex.props(styles.body)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 id={titleId} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <p {...stylex.props(styles.sub)}>{subtitle}</p>
        </div>
        <button type="button" aria-label="Close" title="Close" onClick={() => onOpenChange(false)} {...stylex.props(styles.btn, styles.onNavy, styles.square)}>
          <HugeiconsIcon icon={Cancel01Icon} size={15} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      {lede ? <p {...stylex.props(styles.lede)}>{lede}</p> : null}
      <ul {...stylex.props(styles.list)}>
        {rows.map((r) => (
          <li key={r.id} {...stylex.props(styles.row)}>
            <span aria-hidden {...stylex.props(styles.dot, styles[r.tone ?? "neutral"])} />
            <span {...stylex.props(styles.label)}>{r.label}</span>
            <span {...stylex.props(styles.value)}>{r.value}</span>
          </li>
        ))}
      </ul>
      {primaryAction || secondaryAction ? (
        <footer {...stylex.props(styles.foot)}>
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.btn, styles.accent, styles.wide)}>
              {primaryAction}
            </button>
          ) : null}
          {secondaryAction ? (
            <button type="button" onClick={() => { onSecondaryAction?.(); onOpenChange(false) }} {...stylex.props(styles.btn, styles.onNavy, styles.wide)}>
              {secondaryAction}
            </button>
          ) : null}
        </footer>
      ) : null}
    </div>
  )

  if (presentation === "inline") {
    if (!open) return null
    return (
      <div role="dialog" aria-labelledby={titleId} {...stylex.props(styles.panel)}>
        {body}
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
      {body}
    </dialog>
  )
}

const enter = stylex.keyframes({ from: { transform: "translateX(16px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })

const styles = stylex.create({
  panel: {
    boxSizing: "border-box",
    width: "min(380px, 100%)",
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.1)",
    borderRadius: 20,
    backgroundColor: "#0E2440",
    backgroundImage: "linear-gradient(180deg, #14304F 0%, #0E2440 70%)",
    color: "#FFFFFF",
    colorScheme: "dark",
    fontFamily: "inherit",
  },
  modal: {
    position: "fixed",
    insetBlock: 12,
    right: 12,
    left: "auto",
    margin: 0,
    width: "min(380px, calc(100vw - 24px))",
    maxWidth: "calc(100vw - 24px)",
    height: "auto",
    maxHeight: "calc(100dvh - 24px)",
    overflowY: "auto",
    animationName: enter,
    animationDuration: "240ms",
    animationTimingFunction: "cubic-bezier(.2,.7,.2,1)",
    "::backdrop": { backgroundColor: "rgba(31,32,29,.28)", backdropFilter: "blur(6px)" },
  },
  // Layout lives on this inner wrapper so a closed <dialog> stays hidden.
  body: { display: "grid", alignContent: "start", gap: 14, padding: 20 },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 },
  titles: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 20, fontWeight: 300 },
  sub: { margin: 0, fontSize: 13, color: "#9FC0DE" },
  lede: { margin: 0, padding: 14, borderRadius: 12, backgroundColor: "rgba(178,249,253,.1)", color: "#FFFFFF", fontSize: 14, lineHeight: 1.45 },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 4 },
  row: { display: "flex", alignItems: "center", gap: 10, padding: 12, borderRadius: 12, backgroundColor: "rgba(255,255,255,.06)" },
  dot: { width: 8, height: 8, flexShrink: 0, borderRadius: 999 },
  positive: { backgroundColor: "#B2F9FD" },
  warning: { backgroundColor: "#F6BF17" },
  critical: { backgroundColor: "#FF6A13" },
  neutral: { backgroundColor: "#9FC0DE" },
  label: { flexGrow: 1, minWidth: 0, fontSize: 14, color: "#9FC0DE" },
  value: { fontSize: 15, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  foot: { display: "grid", gap: 8, paddingTop: 4 },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    flexShrink: 0,
    height: 40,
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 12,
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#B2F9FD",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.98)" },
  },
  square: { width: 32, height: 32, paddingInline: 0 },
  wide: { width: "100%" },
  onNavy: { backgroundColor: { default: "rgba(255,255,255,.06)", ":hover": "rgba(255,255,255,.14)" }, color: "#FFFFFF" },
  accent: { backgroundColor: { default: "#FF6A13", ":hover": "#FF8238" }, color: "#1F201D", fontWeight: 500 },
})
