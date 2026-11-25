"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

type Tone = NonNullable<DrawerRow["tone"]>

/**
 * A near-white side sheet with 24px rounded inner corners: a light 22px title, a muted lede,
 * hairline fact rows (toned values get a shaped status dot), and pill buttons in the footer.
 * "inline" renders the panel in place; "modal" opens it in the top layer with a teal scrim.
 */
export function Drawer({ open, onOpenChange, title, subtitle, lede, rows, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction, presentation = "modal" }: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const inline = presentation === "inline"

  useEffect(() => {
    const el = ref.current
    if (inline || !el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open, inline])

  const close = () => onOpenChange(false)

  const panel = (
    <div {...stylex.props(s.sheet, inline && s.sheetInline)}>
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.headText)}>
          <h2 id={titleId} {...stylex.props(s.title)}>
            {title}
          </h2>
          <p {...stylex.props(s.subtitle)}>{subtitle}</p>
        </div>
        <button type="button" aria-label="Close" title="Close" onClick={close} {...stylex.props(s.btn, s.outline, s.square)}>
          <HugeiconsIcon icon={Cancel01Icon} size={17} strokeWidth={1.5} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(s.body)}>
        {lede ? <p {...stylex.props(s.lede)}>{lede}</p> : null}
        <dl {...stylex.props(s.facts)}>
          {rows.map((r) => (
            <div key={r.id} {...stylex.props(s.fact)}>
              <dt {...stylex.props(s.dt)}>{r.label}</dt>
              <dd {...stylex.props(s.dd)}>
                {r.tone && r.tone !== "neutral" ? <span aria-hidden {...stylex.props(s.dot, s[r.tone as Exclude<Tone, "neutral">])} /> : null}
                {r.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {primaryAction || secondaryAction ? (
        <footer {...stylex.props(s.foot)}>
          {secondaryAction ? (
            <button type="button" onClick={() => { onSecondaryAction?.(); onOpenChange(false) }} {...stylex.props(s.btn, s.ghost)}>
              {secondaryAction}
            </button>
          ) : null}
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(s.btn, s.solid)}>
              {primaryAction}
            </button>
          ) : null}
        </footer>
      ) : null}
    </div>
  )

  if (inline) {
    if (!open) return null
    return (
      <section aria-labelledby={titleId} {...stylex.props(s.inline)}>
        {panel}
      </section>
    )
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      {...stylex.props(s.dialog)}
    >
      {panel}
    </dialog>
  )
}

const enter = stylex.keyframes({ from: { transform: "translateX(24px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })

const s = stylex.create({
  dialog: {
    margin: 0,
    marginLeft: "auto",
    padding: 0,
    borderWidth: 0,
    width: "min(440px, 100vw)",
    maxWidth: "100vw",
    height: "100dvh",
    maxHeight: "100dvh",
    backgroundColor: "transparent",
    color: "#0E1515",
    overflow: "visible",
    "::backdrop": { backgroundColor: "rgba(8, 40, 50, 0.38)" },
  },
  inline: { width: "100%", maxWidth: 440, minWidth: 0 },
  sheet: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    minWidth: 0,
    backgroundColor: "#F9FAFA",
    color: "#0E1515",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
    borderTopLeftRadius: 24,
    borderBottomLeftRadius: 24,
    animationName: enter,
    animationDuration: "220ms",
    animationTimingFunction: "ease-out",
  },
  sheetInline: { height: "auto", borderRadius: 24, borderWidth: 1, borderStyle: "solid", borderColor: "#DCE3E3", animationName: "none" },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
    paddingBlock: 20,
    paddingInline: "clamp(18px, 5vw, 24px)",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#E8EDED",
  },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 22, fontWeight: 400, letterSpacing: "-0.01em", lineHeight: 1.2 },
  subtitle: { margin: 0, fontSize: 13, color: "#556265", fontVariantNumeric: "tabular-nums" },
  body: {
    flexGrow: 1,
    overflowY: "auto",
    overscrollBehavior: "contain",
    padding: "clamp(18px, 5vw, 24px)",
    display: "grid",
    alignContent: "start",
    gap: 16,
  },
  lede: { margin: 0, fontSize: 14, color: "#556265", lineHeight: 1.5 },
  facts: { display: "grid", margin: 0 },
  fact: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    paddingBlock: 10,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "#E8EDED",
    fontSize: 14,
  },
  dt: { fontSize: 13, color: "#556265" },
  dd: { display: "inline-flex", alignItems: "center", gap: 8, margin: 0, fontWeight: 500, textAlign: "right", fontVariantNumeric: "tabular-nums" },
  dot: { width: 7, height: 7, flexShrink: 0 },
  positive: { borderRadius: 999, backgroundColor: "#327341" },
  warning: { borderRadius: 1, backgroundColor: "#E08414", transform: "rotate(45deg) scale(.9)" },
  critical: { borderRadius: 1, backgroundColor: "#F04452" },
  foot: {
    display: "flex",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
    paddingBlock: 16,
    paddingInline: "clamp(18px, 5vw, 24px)",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#E8EDED",
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    flexShrink: 0,
    height: 40,
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.98)" },
    outlineColor: "#006889",
  },
  square: { width: 40, paddingInline: 0 },
  outline: { borderColor: "#DCE3E3", backgroundColor: { default: "#F9FAFA", ":hover": "#EEF2F2" }, color: "#0E1515" },
  ghost: { backgroundColor: { default: "transparent", ":hover": "#EEF2F2" }, color: "#0E1515" },
  solid: { backgroundColor: { default: "#006889", ":hover": "#00566F" }, color: "#FFFFFF" },
})
