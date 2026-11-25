"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/** A dark side sheet on desktop and a bottom sheet with a grabber on phones. Rows are field tiles with a short stat bar. */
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

  const modal = presentation === "modal"
  const sheet = (
    <div {...stylex.props(styles.sheet)}>
      {modal ? <span aria-hidden {...stylex.props(styles.grabber)} /> : null}
      <header {...stylex.props(styles.head, modal && styles.headModal)}>
        <div {...stylex.props(styles.headText)}>
          <h2 id={titleId} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        <button type="button" aria-label="Close" onClick={() => onOpenChange(false)} {...stylex.props(styles.close)}>
          <HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.filters)}>{lede}</p> : null}
        <ul {...stylex.props(styles.list)}>
          {rows.map((r) => (
            <li key={r.id} {...stylex.props(styles.row)}>
              <span aria-hidden {...stylex.props(styles.bar, styles[r.tone ?? "neutral"])} />
              <span {...stylex.props(styles.label)}>{r.label}</span>
              <span {...stylex.props(styles.value)}>{r.value}</span>
            </li>
          ))}
        </ul>
      </div>
      {primaryAction || secondaryAction ? (
        <footer {...stylex.props(styles.foot, modal && styles.footModal)}>
          {secondaryAction ? (
            <button type="button" onClick={() => { onSecondaryAction?.(); onOpenChange(false) }} {...stylex.props(styles.btn, styles.secondary)}>
              {secondaryAction}
            </button>
          ) : null}
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.btn, styles.light)}>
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

const slideIn = stylex.keyframes({ from: { transform: "translateX(24px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })
const slideUp = stylex.keyframes({ from: { transform: "translateY(100%)" }, to: { transform: "none" } })

const styles = stylex.create({
  panel: {
    boxSizing: "border-box",
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.06)",
    backgroundColor: "#141316",
    color: "#F5F4F2",
    fontFamily: "inherit",
  },
  inline: { width: "min(460px, 100%)", borderRadius: 28, overflow: "hidden" },
  modal: {
    position: "fixed",
    margin: 0,
    top: { default: 0, [PHONE]: "auto" },
    right: 0,
    bottom: 0,
    left: { default: "auto", [PHONE]: 0 },
    width: { default: "min(460px, 100vw)", [PHONE]: "100%" },
    maxWidth: "100vw",
    height: { default: "100dvh", [PHONE]: "auto" },
    maxHeight: { default: "100dvh", [PHONE]: "92dvh" },
    borderTopLeftRadius: 28,
    borderBottomLeftRadius: { default: 28, [PHONE]: 0 },
    borderTopRightRadius: { default: 0, [PHONE]: 28 },
    borderBottomRightRadius: 0,
    animationName: { default: slideIn, [PHONE]: slideUp },
    animationDuration: { default: "220ms", [PHONE]: "320ms" },
    animationTimingFunction: { default: "cubic-bezier(.2,.7,.2,1)", [PHONE]: "cubic-bezier(.32,.72,0,1)" },
    "::backdrop": { backgroundColor: "rgba(5,4,7,.66)" },
  },
  // Layout lives on this inner wrapper so a closed <dialog> stays hidden.
  sheet: { display: "flex", flexDirection: "column", height: "100%", maxHeight: "inherit", minHeight: 0 },
  grabber: {
    display: { default: "none", [PHONE]: "block" },
    flexShrink: 0,
    width: 40,
    height: 5,
    marginInline: "auto",
    marginTop: 8,
    borderRadius: 999,
    backgroundColor: "#3A383D",
  },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
    paddingBlock: 22,
    paddingInline: 24,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(255,255,255,.05)",
  },
  headModal: { paddingTop: { default: 22, [PHONE]: 12 }, paddingBottom: { default: 22, [PHONE]: 16 }, paddingInline: { default: 24, [PHONE]: 20 } },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 22, fontWeight: 400, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#A6A3AB", fontWeight: 300 },
  close: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 40,
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#222021", ":hover": "#2A292D" },
    color: "#F5F4F2",
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: 2,
  },
  body: { flexGrow: 1, overflowY: "auto", overscrollBehavior: "contain", padding: 24, display: "grid", alignContent: "start", gap: 16 },
  filters: { margin: 0, fontSize: 13, lineHeight: 1.5, color: "#A6A3AB", fontWeight: 300, paddingBlock: 12, paddingInline: 16, borderRadius: 22, backgroundColor: "#1C1B1F" },
  list: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 6 },
  row: { display: "flex", gap: 12, alignItems: "center", paddingBlock: 14, paddingInline: 16, borderRadius: 22, backgroundColor: "#222021" },
  bar: { display: "inline-block", width: 3, height: 14, borderRadius: 2, flexShrink: 0 },
  positive: { backgroundColor: "#6ECC64" },
  warning: { backgroundColor: "#C99A3A" },
  critical: { backgroundColor: "#F2C14E" },
  neutral: { backgroundColor: "#F5F4F2" },
  label: { flexGrow: 1, minWidth: 0, fontSize: 14, color: "#A6A3AB" },
  value: { fontSize: 18, fontWeight: 300, letterSpacing: "-0.01em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  foot: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "flex-end",
    padding: 24,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(255,255,255,.05)",
  },
  footModal: { paddingBottom: { default: 24, [PHONE]: "calc(16px + env(safe-area-inset-bottom))" } },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    flexShrink: 0,
    height: 44,
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 14,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  secondary: { backgroundColor: { default: "rgba(30,29,33,.72)", ":hover": "#2A292D" }, color: "#F5F4F2" },
  light: { backgroundColor: { default: "#FFFFFF", ":hover": "#E4E2DF" }, color: "#111013" },
})
