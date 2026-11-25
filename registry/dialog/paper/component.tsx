"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"

import type { DialogProps } from "../_contract"

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  tone = "default",
  onConfirm,
  presentation = "modal",
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const cancelRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const descriptionId = useId()
  const critical = tone === "critical"

  useEffect(() => {
    if (presentation !== "modal") return
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      if (critical) cancelRef.current?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open, presentation, critical])

  const content = (
    <div {...stylex.props(styles.stack)}>
      <div {...stylex.props(styles.text)}>
        <h2 id={titleId} {...stylex.props(styles.title)}>
          {title}
        </h2>
        <p id={descriptionId} {...stylex.props(styles.description)}>
          {description}
        </p>
      </div>
      <div {...stylex.props(styles.actions)}>
        <button ref={cancelRef} type="button" onClick={() => onOpenChange(false)} {...stylex.props(styles.button)}>
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={() => {
            onConfirm?.()
            onOpenChange(false)
          }}
          {...stylex.props(styles.button, styles.confirm, critical && styles.critical)}
        >
          {confirmLabel}
        </button>
      </div>
    </div>
  )

  if (presentation === "inline") {
    if (!open) return null
    return (
      <div role="dialog" aria-labelledby={titleId} aria-describedby={descriptionId} {...stylex.props(styles.panel)}>
        {content}
      </div>
    )
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault()
        onOpenChange(false)
      }}
      onClose={() => onOpenChange(false)}
      {...stylex.props(styles.panel, styles.modal)}
    >
      {content}
    </dialog>
  )
}

const styles = stylex.create({
  panel: {
    boxSizing: "border-box",
    width: "min(400px, calc(100vw - 32px))",
    maxWidth: "100%",
    padding: 20,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#e7e3dc",
    borderRadius: 10,
    color: "#1b1a18",
    fontFamily: "inherit",
  },
  // Layout lives on an inner wrapper so a closed <dialog> stays hidden.
  stack: { display: "flex", flexDirection: "column", gap: 20 },
  modal: {
    margin: "auto",
    "::backdrop": { backgroundColor: "rgba(27, 26, 24, 0.32)" },
  },
  text: { display: "flex", flexDirection: "column", gap: 6 },
  title: { margin: 0, fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em" },
  description: { margin: 0, fontSize: 13, lineHeight: 1.5, color: "#6e6a63" },
  actions: { display: "flex", justifyContent: "flex-end", flexWrap: "wrap", gap: 8 },
  button: {
    height: 32,
    paddingInline: 12,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#e7e3dc",
    borderRadius: 6,
    backgroundColor: { default: "#ffffff", ":hover": "#f3f0ea" },
    color: "#1b1a18",
    font: "inherit",
    fontSize: 12,
    fontWeight: 500,
    cursor: "pointer",
    outlineOffset: 2,
  },
  confirm: { backgroundColor: { default: "#1b1a18", ":hover": "#33312d" }, borderColor: "#1b1a18", color: "#ffffff" },
  critical: { backgroundColor: { default: "#b8382c", ":hover": "#9f2f25" }, borderColor: "#b8382c" },
})
