"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

const PHONE = "@media (max-width: 767px)"

/**
 * A plain white side panel the full height of the window with one hairline on its inner edge; on
 * phones a bottom sheet with a grabber and 26px top corners. Facts are label and value rows on soft
 * hairlines, with state shown by chip fill, hatching and outline instead of traffic-light colors.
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
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const modal = presentation === "modal"

  useEffect(() => {
    if (!modal) return
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open, modal])

  const close = () => onOpenChange(false)

  const content = (
    <div {...stylex.props(styles.inner, !modal && styles.innerInline)}>
      {modal ? <span aria-hidden {...stylex.props(styles.grabber)} /> : null}
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 id={titleId} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <p {...stylex.props(styles.sub)}>{subtitle}</p>
        </div>
        <button type="button" onClick={close} aria-label="Close" title="Close" {...stylex.props(styles.focus, styles.close)}>
          <HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.lede)}>{lede}</p> : null}
        <dl {...stylex.props(styles.facts)}>
          {rows.map((r: DrawerRow) => (
            <div key={r.id} {...stylex.props(styles.fact)}>
              <dt {...stylex.props(styles.label)}>{r.label}</dt>
              <dd {...stylex.props(styles.value)}>
                <span {...stylex.props(styles.tag, tags[r.tone ?? "neutral"])}>{r.value}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {primaryAction || secondaryAction ? (
        <footer {...stylex.props(styles.foot)}>
          {secondaryAction ? (
            <button
              type="button"
              onClick={() => {
                onSecondaryAction?.()
                close()
              }}
              {...stylex.props(styles.focus, styles.btn, styles.ghost)}
            >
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
              {...stylex.props(styles.focus, styles.btn, styles.primary)}
            >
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
      <div role="dialog" aria-labelledby={titleId} {...stylex.props(styles.inline)}>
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
        close()
      }}
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      {...stylex.props(styles.dialog)}
    >
      {content}
    </dialog>
  )
}

const tags = stylex.create({
  // Hatched: past its time or stuck.
  critical: {
    backgroundColor: "color-mix(in srgb, #1D518D 7%, transparent)",
    backgroundImage: "repeating-linear-gradient(135deg, color-mix(in srgb, #1D518D 12%, transparent) 0 1px, transparent 1px 6px)",
    borderColor: "transparent",
    color: "#2A3342",
    fontWeight: 600,
  },
  // Light blue: needs a look soon.
  warning: { backgroundColor: "#EAF2FE", borderColor: "transparent", color: "#2A3342" },
  // Outlined on white: in hand.
  positive: { backgroundColor: "#FFFFFF", borderColor: "rgba(42, 51, 66, 0.11)", color: "#2A3342" },
  neutral: { backgroundColor: "#F4F4F5", borderColor: "transparent", color: "#2A3342" },
})

const enterSide = stylex.keyframes({ from: { transform: "translateX(24px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })
const enterUp = stylex.keyframes({ from: { transform: "translateY(100%)" }, to: { transform: "none" } })

const styles = stylex.create({
  dialog: {
    boxSizing: "border-box",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "#2A3342",
    fontFamily: "inherit",
    maxWidth: "100vw",
    maxHeight: "100dvh",
    width: { default: "min(440px, 100vw)", [PHONE]: "100vw" },
    height: { default: "100dvh", [PHONE]: "auto" },
    marginBlock: { default: 0, [PHONE]: "auto 0" },
    marginInline: { default: "auto 0", [PHONE]: 0 },
    outline: "none",
    animationName: { default: enterSide, [PHONE]: enterUp },
    animationDuration: { default: "220ms", [PHONE]: "320ms" },
    animationTimingFunction: "cubic-bezier(.2,.7,.2,1)",
    "::backdrop": { backgroundColor: "rgba(14,26,43,.36)" },
  },
  inline: { boxSizing: "border-box", width: "min(440px, 100%)", color: "#2A3342", fontFamily: "inherit" },
  // Layout lives on an inner wrapper so a closed <dialog> stays hidden.
  inner: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    height: { default: "100%", [PHONE]: "auto" },
    maxHeight: { default: "none", [PHONE]: "88dvh" },
    backgroundColor: "#FFFFFF",
    borderInlineStartWidth: { default: 1, [PHONE]: 0 },
    borderInlineStartStyle: "solid",
    borderInlineStartColor: "rgba(42, 51, 66, 0.075)",
    borderTopLeftRadius: { default: 0, [PHONE]: 26 },
    borderTopRightRadius: { default: 0, [PHONE]: 26 },
    paddingBottom: { default: 0, [PHONE]: "env(safe-area-inset-bottom)" },
  },
  innerInline: {
    height: "auto",
    maxHeight: "none",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42, 51, 66, 0.075)",
    borderRadius: 16,
    overflow: "hidden",
  },
  grabber: {
    display: { default: "none", [PHONE]: "block" },
    flexShrink: 0,
    width: 36,
    height: 5,
    marginTop: 6,
    marginInline: "auto",
    borderRadius: 999,
    backgroundColor: "rgba(42, 51, 66, 0.11)",
  },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 10,
    paddingBlock: 16,
    paddingInline: 20,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(42, 51, 66, 0.075)",
  },
  headText: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0 },
  title: { margin: 0, fontSize: 16, fontWeight: 600, lineHeight: 1.3 },
  sub: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5E6673" },
  focus: {
    font: "inherit",
    cursor: "pointer",
    outlineColor: "#3284F6",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  close: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: { default: 30, "@media (pointer: coarse)": 36 },
    height: { default: 28, "@media (pointer: coarse)": 36 },
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#F4F4F5" },
    color: "#2A3342",
  },
  body: { display: "flex", flexDirection: "column", gap: 14, flexGrow: 1, minHeight: 0, overflowY: "auto", padding: 20 },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.45, color: "#2A3342", textWrap: "pretty" },
  facts: { display: "flex", flexDirection: "column", margin: 0 },
  fact: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingBlock: 9,
    borderBottomWidth: { default: 1, ":last-child": 0 },
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(42, 51, 66, 0.04)",
  },
  label: { minWidth: 0, fontSize: 12.5, fontWeight: 500, lineHeight: 1.3, color: "#5E6673" },
  value: { margin: 0, flexShrink: 0 },
  tag: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    height: 22,
    paddingInline: 8,
    borderRadius: 7,
    borderWidth: 1,
    borderStyle: "solid",
    fontSize: 11.5,
    fontWeight: 500,
    lineHeight: 1,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  },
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
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    transitionProperty: "background-color, border-color, color",
    transitionDuration: "140ms",
  },
  ghost: { backgroundColor: { default: "transparent", ":hover": "#F4F4F5" }, color: "#2A3342" },
  primary: {
    backgroundColor: { default: "#1D518D", ":hover": "#245FA3" },
    borderColor: { default: "#1D518D", ":hover": "#245FA3" },
    color: "#FFFFFF",
  },
})
