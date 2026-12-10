"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"

import type { DialogProps } from "../_contract"

const PHONE = "@media (max-width: 767px)"

/**
 * A white box on one hairline with 16px corners, set high on the screen over a soft ink scrim. The
 * question and its consequence lead; the footer pairs a ghost cancel with a filled pill, deep blue
 * for an ordinary step and ink for one that can't be undone. No red: weight and fill carry the stake.
 */
export function Dialog({ open, onOpenChange, title, description, confirmLabel, cancelLabel = "Cancel", tone = "default", onConfirm, presentation = "modal" }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descId = useId()
  const modal = presentation === "modal"

  useEffect(() => {
    if (!modal) return
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open, modal])

  const close = () => onOpenChange(false)

  const box = (
    <div {...stylex.props(styles.box)}>
      <div {...stylex.props(styles.body)}>
        <h2 id={titleId} {...stylex.props(styles.title)}>
          {title}
        </h2>
        <p id={descId} {...stylex.props(styles.desc)}>
          {description}
        </p>
      </div>
      <footer {...stylex.props(styles.foot)}>
        <button type="button" onClick={close} autoFocus={modal} {...stylex.props(styles.btn, styles.ghost)}>
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={() => {
            onConfirm?.()
            close()
          }}
          {...stylex.props(styles.btn, tone === "critical" ? styles.critical : styles.primary)}
        >
          {confirmLabel}
        </button>
      </footer>
    </div>
  )

  if (!modal) {
    if (!open) return null
    return (
      <div role="alertdialog" aria-labelledby={titleId} aria-describedby={descId} {...stylex.props(styles.inline)}>
        {box}
      </div>
    )
  }

  return (
    <dialog
      ref={ref}
      role={tone === "critical" ? "alertdialog" : undefined}
      aria-labelledby={titleId}
      aria-describedby={descId}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      {...stylex.props(styles.dialog)}
    >
      {box}
    </dialog>
  )
}

const enter = stylex.keyframes({ from: { transform: "translateY(6px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })

const styles = stylex.create({
  dialog: {
    boxSizing: "border-box",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#2A3342",
    fontFamily: "inherit",
    width: "min(460px, calc(100vw - 24px))",
    maxWidth: "none",
    marginTop: { default: "12vh", [PHONE]: "auto" },
    marginBottom: { default: "auto", [PHONE]: "calc(12px + env(safe-area-inset-bottom))" },
    marginInline: "auto",
    outline: "none",
    animationName: enter,
    animationDuration: "220ms",
    animationTimingFunction: "cubic-bezier(.2,.7,.2,1)",
    "::backdrop": { backgroundColor: "rgba(14,26,43,.36)" },
  },
  inline: { boxSizing: "border-box", width: "min(460px, 100%)", color: "#2A3342", fontFamily: "inherit" },
  box: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42, 51, 66, 0.075)",
    borderRadius: 16,
    overflow: "hidden",
  },
  body: { display: "flex", flexDirection: "column", gap: 6, paddingTop: 20, paddingBottom: 18, paddingInline: 20 },
  title: { margin: 0, fontSize: 16, fontWeight: 600, lineHeight: 1.3, textWrap: "balance" },
  desc: { margin: 0, fontSize: 13, lineHeight: 1.5, color: "#5E6673", textWrap: "pretty" },
  foot: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "flex-end",
    gap: 8,
    paddingBlock: 12,
    paddingInline: 16,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(42, 51, 66, 0.04)",
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexGrow: { default: 0, "@media (max-width: 767px)": 1 },
    height: { default: 32, "@media (pointer: coarse)": 44 },
    paddingInline: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, border-color, color",
    transitionDuration: "140ms",
    outlineColor: "#3284F6",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  ghost: { backgroundColor: { default: "transparent", ":hover": "#F4F4F5" }, color: "#2A3342" },
  primary: {
    backgroundColor: { default: "#1D518D", ":hover": "#245FA3" },
    borderColor: { default: "#1D518D", ":hover": "#245FA3" },
    color: "#FFFFFF",
  },
  critical: {
    backgroundColor: { default: "#2A3342", ":hover": "#3A4456" },
    borderColor: { default: "#2A3342", ":hover": "#3A4456" },
    color: "#FFFFFF",
  },
})
