"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

type Tone = NonNullable<DrawerRow["tone"]>

/** A floating white side sheet: bold title, round close button, facts as soft tiles, lime primary action. */
export function Drawer({ open, onOpenChange, title, subtitle, lede, rows, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction, presentation = "modal" }: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    if (presentation !== "modal") return
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    else if (!open && d.open) d.close()
  }, [open, presentation])

  const content = (
    <div {...stylex.props(styles.inner)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 id={titleId} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        <button type="button" aria-label="Close" onClick={() => onOpenChange(false)} {...stylex.props(styles.close)}>
          <HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.lede)}>{lede}</p> : null}
        <dl {...stylex.props(styles.facts)}>
          {rows.map((r) => (
            <div key={r.id} {...stylex.props(styles.fact)}>
              <dt {...stylex.props(styles.factLabel)}>{r.label}</dt>
              <dd {...stylex.props(styles.factValue, TONE[r.tone ?? "neutral"])}>{r.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {primaryAction || secondaryAction ? (
        <footer {...stylex.props(styles.foot)}>
          {secondaryAction ? (
            <button type="button" onClick={() => { onSecondaryAction?.(); onOpenChange(false) }} {...stylex.props(styles.btn, styles.ghost)}>
              {secondaryAction}
            </button>
          ) : null}
          {primaryAction ? (
            <button
              type="button"
              onClick={() => {
                onPrimaryAction?.()
                onOpenChange(false)
              }}
              {...stylex.props(styles.btn, styles.accent)}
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
      <div role="dialog" aria-labelledby={titleId} {...stylex.props(styles.sheet)}>
        {content}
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
      {content}
    </dialog>
  )
}

const enter = stylex.keyframes({ from: { transform: "translateX(32px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })

const styles = stylex.create({
  sheet: {
    boxSizing: "border-box",
    width: "min(460px, calc(100vw - 24px))",
    maxWidth: "100%",
    padding: 0,
    backgroundColor: "#FFFFFF",
    color: "#111111",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E3E3E0",
    borderRadius: 28,
    fontFamily: "inherit",
  },
  modal: {
    position: "fixed",
    inset: "12px 12px 12px auto",
    height: "calc(100dvh - 24px)",
    maxHeight: "none",
    margin: 0,
    overflow: "hidden",
    animationName: enter,
    animationDuration: "320ms",
    animationTimingFunction: "cubic-bezier(.32,.72,0,1)",
    "::backdrop": { backgroundColor: "rgba(17,17,17,.36)" },
  },
  // Layout lives here, not on the <dialog>, so a closed dialog stays hidden.
  inner: { display: "flex", flexDirection: "column", height: "100%", minHeight: 0 },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, paddingTop: 22, paddingBottom: 12, paddingInline: { default: 24, "@media (max-width: 480px)": 20 } },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: { default: 22, "@media (max-width: 480px)": 20 }, fontWeight: 600, letterSpacing: "-0.015em", lineHeight: 1.2 },
  subtitle: { margin: 0, fontSize: 14, color: "#696969" },
  close: {
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#F7F8F3", ":hover": "#EEF0E6" },
    color: "#111111",
    cursor: "pointer",
  },
  body: { flexGrow: 1, overflowY: "auto", overscrollBehavior: "contain", paddingBlock: 8, paddingInline: { default: 24, "@media (max-width: 480px)": 20 }, display: "grid", alignContent: "start", gap: 18 },
  lede: { margin: 0, fontSize: 16, lineHeight: 1.45 },
  facts: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8, margin: 0 },
  fact: { display: "grid", gap: 2, padding: 14, borderRadius: 16, backgroundColor: "#F7F8F3", minWidth: 0 },
  factLabel: { fontSize: 12, color: "#696969" },
  factValue: { margin: 0, fontSize: 15, fontWeight: 600, fontVariantNumeric: "tabular-nums" },
  positive: { color: "#3E5C0C" },
  warning: { color: "#8A4B00" },
  critical: { color: "#B42318" },
  neutral: { color: "#111111" },
  foot: { display: "flex", justifyContent: "flex-end", flexWrap: "wrap", gap: 8, paddingBlock: 16, paddingInline: { default: 24, "@media (max-width: 480px)": 20 } },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 44,
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 15,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  ghost: { backgroundColor: { default: "transparent", ":hover": "#F7F8F3" }, color: "#111111" },
  accent: { backgroundColor: { default: "#DCFF44", ":hover": "#CFF22F" }, color: "#111111" },
})

const TONE: Record<Tone, stylex.StyleXStyles> = {
  positive: styles.positive,
  warning: styles.warning,
  critical: styles.critical,
  neutral: styles.neutral,
}
