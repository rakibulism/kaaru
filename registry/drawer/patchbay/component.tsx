"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps } from "../_contract"

/**
 * A frosted glass side sheet with big round corners, inset from the edge: a thin title and a round
 * hairline close button, a lede, the numbers as soft fact tiles, then capsule actions.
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

  useEffect(() => {
    if (presentation !== "modal") return
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    else if (!open && d.open) d.close()
  }, [open, presentation])

  const sheet = (
    <div {...stylex.props(styles.sheet)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 id={titleId} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        <button type="button" aria-label="Close" title="Close" onClick={() => onOpenChange(false)} {...stylex.props(styles.btn, styles.outline, styles.square)}>
          <HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.lede)}>{lede}</p> : null}
        <dl {...stylex.props(styles.counts)}>
          {rows.map((r) => {
            const tone = r.tone ?? "neutral"
            return (
              <div key={r.id} {...stylex.props(styles.fact)}>
                <dt {...stylex.props(styles.label)}>
                  <span aria-hidden {...stylex.props(styles.dot, dots[tone])} />
                  {r.label}
                </dt>
                <dd {...stylex.props(styles.value, tone === "critical" && styles.critical)}>{r.value}</dd>
              </div>
            )
          })}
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
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.btn, styles.solid)}>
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

const enter = stylex.keyframes({ from: { transform: "translateX(24px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })

const dots = stylex.create({
  positive: { backgroundColor: "#141316" },
  warning: { backgroundColor: "#FFF35E", borderWidth: 1, borderStyle: "solid", borderColor: "#141316" },
  critical: { backgroundColor: "#F24C92" },
  neutral: { borderWidth: 1, borderStyle: "solid", borderColor: "#A7A3AD" },
})

const styles = stylex.create({
  panel: {
    boxSizing: "border-box",
    padding: 0,
    backgroundColor: "rgba(246,244,248,.9)",
    backdropFilter: "blur(32px) saturate(160%)",
    WebkitBackdropFilter: "blur(32px) saturate(160%)",
    color: "#141316",
    fontFamily: "inherit",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.9)",
    borderRadius: 22,
    overflow: "hidden",
  },
  inline: { width: "min(440px, 100%)", maxWidth: "100%" },
  modal: {
    position: "fixed",
    insetBlock: 0,
    insetInlineStart: "auto",
    insetInlineEnd: 0,
    width: "min(440px, calc(100vw - 24px))",
    maxWidth: "none",
    height: "calc(100dvh - 24px)",
    maxHeight: "none",
    margin: 12,
    animationName: enter,
    animationDuration: "220ms",
    animationTimingFunction: "ease-out",
    "::backdrop": { backgroundColor: "rgba(30,24,40,.32)" },
  },
  // Layout lives on this inner wrapper so a closed <dialog> stays hidden.
  sheet: { display: "flex", flexDirection: "column", height: "100%", minHeight: 0 },
  head: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    paddingBlock: 20,
    paddingInline: { default: 24, "@media (max-width: 860px)": 20 },
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(20,19,22,.08)",
  },
  titles: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 24, fontWeight: 400, letterSpacing: "-0.01em", lineHeight: 1.15 },
  subtitle: { margin: 0, fontSize: 13, color: "#66626C" },
  body: {
    flexGrow: 1,
    overflowY: "auto",
    overscrollBehavior: "contain",
    padding: { default: 24, "@media (max-width: 860px)": 20 },
    display: "grid",
    alignContent: "start",
    gap: 16,
  },
  lede: { margin: 0, fontSize: 15, lineHeight: 1.5 },
  counts: { margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: 8 },
  fact: { display: "grid", gap: 2, padding: 10, borderRadius: 16, backgroundColor: "rgba(20,19,22,.05)" },
  label: { display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#66626C" },
  dot: { width: 7, height: 7, boxSizing: "border-box", borderRadius: 999, flexShrink: 0 },
  value: { margin: 0, fontSize: 15, fontWeight: 500, fontVariantNumeric: "tabular-nums", overflowWrap: "anywhere" },
  critical: { color: "#C2332E" },
  foot: {
    display: "flex",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
    paddingBlock: 16,
    paddingInline: { default: 24, "@media (max-width: 860px)": 20 },
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(20,19,22,.08)",
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    flexShrink: 0,
    height: 44,
    paddingInline: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 15,
    fontWeight: 400,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#D42E74",
    outlineOffset: 3,
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  solid: { backgroundColor: { default: "#141316", ":hover": "#2E2C33" }, color: "#FFFFFF" },
  outline: { borderColor: "#D6D2DA", backgroundColor: { default: "transparent", ":hover": "rgba(20,19,22,.05)" }, color: "#141316" },
  ghost: { backgroundColor: { default: "transparent", ":hover": "rgba(20,19,22,.05)" }, color: "#141316" },
  square: { width: 44, paddingInline: 0 },
})
