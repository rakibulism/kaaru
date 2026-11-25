"use client"

import { useEffect, useId, useRef, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

type Tone = NonNullable<DrawerRow["tone"]>

/** A value in a pill whose fill and dot shape carry the tone: lime round, yellow ring, violet square. */
function Tag({ tone, children }: { tone?: Tone; children: ReactNode }) {
  if (!tone || tone === "neutral") return <span {...stylex.props(s.plain)}>{children}</span>
  return (
    <span {...stylex.props(s.tag, s[tone])}>
      <span aria-hidden {...stylex.props(s.dot, s[`${tone}Dot`])} />
      {children}
    </span>
  )
}

/**
 * A side sheet on a near-white ground with a large thin title, a two-column list of graded figures,
 * and pill buttons in a footer. "inline" renders the panel in place; "modal" opens it in the top layer.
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
        <dl {...stylex.props(s.dl)}>
          {rows.map((r) => (
            <div key={r.id} {...stylex.props(s.pair)}>
              <dt {...stylex.props(s.dt)}>{r.label}</dt>
              <dd {...stylex.props(s.dd)}>
                <Tag tone={r.tone}>{r.value}</Tag>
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
    width: "min(460px, 100vw)",
    maxWidth: "100vw",
    height: "100dvh",
    maxHeight: "100dvh",
    backgroundColor: "transparent",
    color: "#0B0B0F",
    overflow: "visible",
    "::backdrop": { backgroundColor: "rgba(11,11,15,.32)" },
  },
  inline: { width: "100%", maxWidth: 460, minWidth: 0 },
  sheet: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    minWidth: 0,
    backgroundColor: "#FBFBFD",
    color: "#0B0B0F",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    borderLeftWidth: 1,
    borderLeftStyle: "solid",
    borderLeftColor: "#DCDBE2",
    animationName: enter,
    animationDuration: "220ms",
    animationTimingFunction: "ease-out",
  },
  sheetInline: { height: "auto", borderRadius: 16, borderWidth: 1, borderStyle: "solid", borderColor: "#DCDBE2", animationName: "none" },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
    paddingBlock: 20,
    paddingInline: "clamp(20px, 4vw, 24px)",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#DCDBE2",
  },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 26, fontWeight: 400, letterSpacing: "-0.015em", lineHeight: 1.15 },
  subtitle: { margin: 0, fontSize: 14, color: "#5E5D63" },
  body: {
    flexGrow: 1,
    overflowY: "auto",
    overscrollBehavior: "contain",
    padding: "clamp(20px, 4vw, 24px)",
    display: "grid",
    alignContent: "start",
    gap: 16,
  },
  lede: { margin: 0, fontSize: 14, color: "#5E5D63" },
  dl: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12, margin: 0 },
  pair: { display: "grid", gap: 4, minWidth: 0 },
  dt: { fontSize: 13, color: "#5E5D63" },
  dd: { margin: 0, fontSize: 15, fontWeight: 500, fontVariantNumeric: "tabular-nums" },
  plain: { fontVariantNumeric: "tabular-nums" },
  tag: { display: "inline-flex", alignItems: "center", gap: 6, height: 26, paddingInline: 10, borderRadius: 999, fontSize: 14, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" },
  positive: { backgroundColor: "#90FF00", color: "#0B0B0F" },
  warning: { backgroundColor: "#FFCB2E", color: "#0B0B0F" },
  critical: { backgroundColor: "#7000FF", color: "#FFFFFF" },
  dot: { width: 7, height: 7, flexShrink: 0, borderRadius: 999 },
  positiveDot: { backgroundColor: "#0B0B0F" },
  warningDot: { borderWidth: 1.5, borderStyle: "solid", borderColor: "#0B0B0F" },
  criticalDot: { backgroundColor: "#FFFFFF", borderRadius: 1 },
  foot: {
    display: "flex",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
    paddingBlock: 16,
    paddingInline: "clamp(20px, 4vw, 24px)",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#DCDBE2",
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 42,
    paddingInline: 18,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 15,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
    outlineColor: "#7000FF",
    outlineOffset: 2,
  },
  solid: { backgroundColor: { default: "#0B0B0F", ":hover": "#2B2A31" }, color: "#FFFFFF" },
  outline: { borderColor: "#D6D5DD", backgroundColor: { default: "#F4F3F8", ":hover": "#FFFFFF" }, color: "#0B0B0F" },
  ghost: { backgroundColor: { default: "transparent", ":hover": "#F4F3F8" }, color: "#0B0B0F" },
  square: { width: 42, paddingInline: 0 },
})
