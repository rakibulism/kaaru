"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

/**
 * A cream sheet that floats 12px in from the edge with a 24px radius: a light 22px title,
 * hairline fact rows, and pill buttons in the footer. "inline" renders it in place; "modal" uses the top layer.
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
          <HugeiconsIcon icon={Cancel01Icon} size={17} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(s.body)}>
        {lede ? <p {...stylex.props(s.lede)}>{lede}</p> : null}
        <dl {...stylex.props(s.facts)}>
          {rows.map((r) => (
            <Fact key={r.id} row={r} />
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

function Fact({ row }: { row: DrawerRow }) {
  const tone = row.tone ?? "neutral"
  return (
    <div {...stylex.props(s.fact)}>
      <dt {...stylex.props(s.k)}>{row.label}</dt>
      <dd {...stylex.props(s.v, s[tone])}>{row.value}</dd>
    </div>
  )
}

const enter = stylex.keyframes({ from: { transform: "translateX(24px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })

const s = stylex.create({
  dialog: {
    margin: 0,
    marginLeft: "auto",
    padding: 12,
    borderWidth: 0,
    width: "min(464px, 100vw)",
    maxWidth: "100vw",
    height: "100dvh",
    maxHeight: "100dvh",
    backgroundColor: "transparent",
    color: "#1E2812",
    overflow: "visible",
    outline: "none",
    "::backdrop": { backgroundColor: "rgba(30,45,40,.32)" },
  },
  inline: { width: "100%", maxWidth: 440, minWidth: 0 },
  sheet: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    minWidth: 0,
    backgroundColor: "#F7F4EA",
    color: "#1E2812",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
    borderRadius: 24,
    overflow: "hidden",
    animationName: enter,
    animationDuration: "220ms",
    animationTimingFunction: "ease-out",
  },
  sheetInline: { height: "auto", animationName: "none" },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
    paddingBlock: 20,
    paddingInline: "clamp(18px, 4vw, 24px)",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(60,70,40,0.09)",
  },
  headText: { display: "grid", gap: 2, minWidth: 0 },
  title: { margin: 0, fontSize: 22, fontWeight: 400, letterSpacing: "-0.01em", lineHeight: 1.2 },
  subtitle: { margin: 0, fontSize: 13, color: "#545E47" },
  body: {
    flexGrow: 1,
    overflowY: "auto",
    overscrollBehavior: "contain",
    padding: "clamp(18px, 4vw, 24px)",
    display: "grid",
    alignContent: "start",
    gap: 16,
  },
  lede: { margin: 0, fontSize: 14, color: "#545E47" },
  facts: { display: "grid", margin: 0 },
  fact: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 16,
    paddingBlock: 9,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(60,70,40,0.09)",
    flexWrap: "wrap",
  },
  k: { fontSize: 14, color: "#545E47" },
  v: { margin: 0, fontSize: 14, textAlign: "right", fontVariantNumeric: "tabular-nums" },
  positive: { color: "#3B6B1E", fontWeight: 500 },
  warning: { color: "#1E2812", fontWeight: 500, paddingInline: 8, borderRadius: 999, backgroundColor: "#FDC985" },
  critical: { color: "#94420F", fontWeight: 500 },
  neutral: { color: "#1E2812" },
  foot: {
    display: "flex",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
    paddingBlock: 16,
    paddingInline: "clamp(18px, 4vw, 24px)",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(60,70,40,0.09)",
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 42,
    paddingInline: 18,
    flexShrink: 0,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
    outlineColor: "#1E2812",
    outlineOffset: 2,
  },
  square: { width: 42, paddingInline: 0 },
  outline: { backgroundColor: { default: "rgba(120,128,100,0.10)", ":hover": "rgba(120,128,100,0.17)" }, color: "#1E2812" },
  ghost: { backgroundColor: { default: "transparent", ":hover": "rgba(120,128,100,0.10)" }, color: "#1E2812" },
  solid: { backgroundColor: { default: "#1E2812", ":hover": "#344126" }, color: "#EAF7B4" },
})
