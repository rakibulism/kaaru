"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const WORD: Record<NonNullable<DrawerRow["tone"]>, string | null> = { positive: "OK", warning: "Check", critical: "Action", neutral: null }

const enterSide = stylex.keyframes({ from: { transform: "translateX(28px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })
const enterUp = stylex.keyframes({ from: { transform: "translateY(100%)" }, to: { transform: "none" } })

/**
 * Desktop: a floating white side sheet with 28px corners. Phone: a bottom sheet with a grabber.
 * An uppercase kicker over a light 28px title, a round close button, gray fact tiles with state badges,
 * and a footer of one white and one black pill.
 */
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
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    if (presentation !== "modal") return
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    else if (!open && dialog.open) dialog.close()
  }, [open, presentation])

  const close = () => onOpenChange(false)

  const sheet = (modal: boolean) => (
    <div {...stylex.props(styles.sheet, modal ? styles.sheetModal : styles.sheetInline)}>
      {modal ? (
        <div aria-hidden="true" {...stylex.props(styles.grab)}>
          <span {...stylex.props(styles.grabber)} />
        </div>
      ) : null}
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <span {...stylex.props(styles.kicker)}>{subtitle}</span>
          <h2 id={titleId} {...stylex.props(styles.title)}>
            {title}
          </h2>
        </div>
        <button type="button" aria-label="Close" onClick={close} {...stylex.props(styles.round)}>
          <HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.p)}>{lede}</p> : null}
        {rows.map((row) => {
          const tone = row.tone ?? "neutral"
          const word = WORD[tone]
          return (
            <div key={row.id} {...stylex.props(styles.fact)}>
              <span {...stylex.props(styles.factMain)}>
                <span {...stylex.props(styles.factLabel)}>{row.label}</span>
                <span {...stylex.props(styles.factValue)}>{row.value}</span>
              </span>
              {word ? (
                <span {...stylex.props(styles.badge, styles[tone])}>
                  <span aria-hidden="true" {...stylex.props(styles.badgeDot)} />
                  {word}
                </span>
              ) : null}
            </div>
          )
        })}
      </div>
      {primaryAction || secondaryAction ? (
        <footer {...stylex.props(styles.foot)}>
          {secondaryAction ? (
            <button type="button" onClick={() => { onSecondaryAction?.(); onOpenChange(false) }} {...stylex.props(styles.pill, styles.pillLight)}>
              {secondaryAction}
            </button>
          ) : null}
          {primaryAction ? (
            <button
              type="button"
              onClick={() => {
                onPrimaryAction?.()
                close()
              }}
              {...stylex.props(styles.pill, styles.pillGrow)}
            >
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
      <section role="dialog" aria-labelledby={titleId} {...stylex.props(styles.inline)}>
        {sheet(false)}
      </section>
    )
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
      {...stylex.props(styles.dialog)}
    >
      {sheet(true)}
    </dialog>
  )
}

const styles = stylex.create({
  dialog: {
    position: "fixed",
    inset: { default: "12px 12px 12px auto", [PHONE]: "auto 0 0 0" },
    width: { default: "min(480px, calc(100vw - 24px))", [PHONE]: "100%" },
    maxWidth: "none",
    height: { default: "calc(100dvh - 24px)", [PHONE]: "auto" },
    maxHeight: { default: "none", [PHONE]: "80dvh" },
    margin: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#151515",
    overflow: "visible",
    fontFamily: "inherit",
    "::backdrop": { backgroundColor: "rgba(16,16,16,.36)" },
  },
  inline: { width: "100%", maxWidth: 480, fontFamily: "inherit" },
  sheet: {
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    width: "100%",
    backgroundColor: "#FFFFFF",
    color: "#151515",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E1E2E4",
    overflow: "hidden",
  },
  sheetModal: {
    height: { default: "100%", [PHONE]: "auto" },
    maxHeight: { default: null, [PHONE]: "80dvh" },
    borderRadius: { default: 28, [PHONE]: "30px 30px 0 0" },
    paddingBottom: { default: 0, [PHONE]: "env(safe-area-inset-bottom)" },
    animationName: { default: enterSide, [PHONE]: enterUp, "@media (prefers-reduced-motion: reduce)": "none" },
    animationDuration: "320ms",
    animationTimingFunction: "cubic-bezier(.32,.72,0,1)",
  },
  sheetInline: { borderRadius: 28 },
  grab: { display: { default: "none", [PHONE]: "flex" }, justifyContent: "center", alignItems: "center", height: 24 },
  grabber: { width: 40, height: 5, borderRadius: 999, backgroundColor: "#D5D6D8" },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
    paddingTop: { default: 26, [PHONE]: 6 },
    paddingBottom: 6,
    paddingInline: { default: 28, [PHONE]: 20 },
  },
  headText: { display: "grid", gap: 6, minWidth: 0, paddingTop: 4 },
  kicker: { fontSize: 12, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#5F6267" },
  title: { margin: 0, fontSize: { default: 28, [PHONE]: 24 }, fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 1.1 },
  round: {
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    width: 44,
    height: 44,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#F3F3F4", ":hover": "#E8E9EA" },
    color: "#151515",
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.94)" },
    transitionProperty: "transform, background-color",
    transitionDuration: "140ms",
  },
  body: {
    flexGrow: 1,
    overflowY: "auto",
    overscrollBehavior: "contain",
    paddingBlock: 16,
    paddingInline: { default: 28, [PHONE]: 20 },
    display: "grid",
    alignContent: "start",
    gap: 10,
  },
  p: { margin: 0, marginBottom: 6, fontSize: 15, lineHeight: 1.5, color: "#151515" },
  fact: { display: "flex", alignItems: "center", gap: 10, padding: 14, borderRadius: 18, backgroundColor: "#F3F3F4" },
  factMain: { display: "grid", gap: 2, flexGrow: 1, minWidth: 0 },
  factLabel: { fontSize: 13, color: "#5F6267" },
  factValue: { fontSize: 15, fontWeight: 600, fontVariantNumeric: "tabular-nums" },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    flexShrink: 0,
    paddingBlock: 4,
    paddingInline: 10,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    whiteSpace: "nowrap",
  },
  badgeDot: { width: 6, height: 6, borderRadius: 999, backgroundColor: "currentColor" },
  positive: { backgroundColor: "#E1F2E5", color: "#2E8A47" },
  warning: { backgroundColor: "#FCEFD9", color: "#B66F0A" },
  critical: { backgroundColor: "#FBE3DE", color: "#D3402A" },
  neutral: { backgroundColor: "#FFFFFF", color: "#5F6267" },
  foot: {
    display: "flex",
    gap: 8,
    paddingBlock: 16,
    paddingInline: { default: 28, [PHONE]: 20 },
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#EEEFF0",
  },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    minHeight: 44,
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#151515",
    borderRadius: 999,
    backgroundColor: { default: "#151515", ":hover": "#2C2C2C" },
    color: "#FFFFFF",
    font: "inherit",
    fontSize: 14,
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.97)" },
    transitionProperty: "transform, background-color",
    transitionDuration: "140ms",
  },
  pillLight: { backgroundColor: { default: "#FFFFFF", ":hover": "#F3F3F4" }, borderColor: "#E1E2E4", color: "#151515" },
  pillGrow: { flexGrow: 1, minWidth: 0 },
})
