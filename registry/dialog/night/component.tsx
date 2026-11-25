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
    width: "min(460px, calc(100vw - 32px))",
    maxWidth: "100%",
    padding: 28,
    backgroundColor: "#17181b",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#26282c",
    borderRadius: 20,
    color: "#ececee",
    fontFamily: "inherit",
  },
  // Layout lives on an inner wrapper so a closed <dialog> stays hidden.
  stack: { display: "flex", flexDirection: "column", gap: 28 },
  modal: {
    margin: "auto",
    "::backdrop": { backgroundColor: "rgba(5, 6, 8, 0.6)", backdropFilter: "blur(6px)" },
  },
  text: { display: "flex", flexDirection: "column", gap: 10 },
  title: { margin: 0, fontSize: 24, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.2 },
  description: { margin: 0, fontSize: 14, lineHeight: 1.6, color: "#8d9098" },
  actions: { display: "flex", justifyContent: "flex-end", flexWrap: "wrap", gap: 10 },
  button: {
    height: 44,
    paddingInline: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#26282c",
    borderRadius: 14,
    backgroundColor: { default: "transparent", ":hover": "#1c1e24" },
    color: "#ececee",
    font: "inherit",
    fontSize: 14,
    cursor: "pointer",
    outlineColor: "#9db4ff",
    outlineOffset: 2,
  },
  confirm: { backgroundColor: { default: "#9db4ff", ":hover": "#b4c6ff" }, borderColor: "#9db4ff", color: "#0d1020", fontWeight: 500 },
  critical: { backgroundColor: { default: "#ff8f84", ":hover": "#ffa69d" }, borderColor: "#ff8f84", color: "#2a0905" },
})
