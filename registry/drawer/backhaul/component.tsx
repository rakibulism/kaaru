"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon, Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * Desktop: a white side sheet with a hairline and 22px corners. Phone: a bottom sheet with a grabber.
 * Facts sit on soft hairlines with tinted state pills; the primary action is the ink pill with a white round arrow.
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

  const body = (
    <div {...stylex.props(styles.inner)}>
      <div aria-hidden {...stylex.props(styles.grab)}>
        <span {...stylex.props(styles.grabber)} />
      </div>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 id={titleId} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        <button type="button" aria-label="Close" title="Close" onClick={() => onOpenChange(false)} {...stylex.props(styles.close)}>
          <HugeiconsIcon icon={Cancel01Icon} size={15} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.lede)}>{lede}</p> : null}
        <dl {...stylex.props(styles.facts)}>
          {rows.map((r) => (
            <Row key={r.id} row={r} />
          ))}
        </dl>
      </div>
      {primaryAction || secondaryAction ? (
        <footer {...stylex.props(styles.foot)}>
          {secondaryAction ? (
            <button type="button" onClick={() => { onSecondaryAction?.(); onOpenChange(false) }} {...stylex.props(styles.button, styles.outline)}>
              {secondaryAction}
            </button>
          ) : null}
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.button, styles.cta)}>
              {primaryAction}
              <span aria-hidden {...stylex.props(styles.arrow)}>
                <HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={2} />
              </span>
            </button>
          ) : null}
        </footer>
      ) : null}
    </div>
  )

  if (presentation === "inline") {
    if (!open) return null
    return (
      <div role="dialog" aria-labelledby={titleId} {...stylex.props(styles.sheet, styles.inline)}>
        {body}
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
      {body}
    </dialog>
  )
}

function Row({ row }: { row: DrawerRow }) {
  const tone = row.tone ?? "neutral"
  return (
    <div {...stylex.props(styles.fact)}>
      <dt {...stylex.props(styles.dt)}>{row.label}</dt>
      <dd {...stylex.props(styles.dd)}>
        {tone === "neutral" ? row.value : <span {...stylex.props(styles.pill, PILL[tone])}>{row.value}</span>}
      </dd>
    </div>
  )
}

const enterSide = stylex.keyframes({ from: { transform: "translateX(24px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })
const enterUp = stylex.keyframes({ from: { transform: "translateY(100%)" }, to: { transform: "none" } })

const styles = stylex.create({
  sheet: {
    boxSizing: "border-box",
    padding: 0,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E6E6EA",
    borderRadius: 22,
    color: "#0C0C0E",
    fontFamily: "inherit",
    overflow: "hidden",
  },
  inline: { width: "min(460px, 100%)", maxWidth: "100%", minHeight: 480, display: "flex" },
  modal: {
    position: "fixed",
    margin: 0,
    top: { default: 12, [PHONE]: "auto" },
    bottom: { default: 12, [PHONE]: 0 },
    right: { default: 12, [PHONE]: 0 },
    left: { default: "auto", [PHONE]: 0 },
    width: { default: "min(460px, calc(100vw - 24px))", [PHONE]: "100%" },
    maxWidth: "100vw",
    height: { default: "calc(100dvh - 24px)", [PHONE]: "auto" },
    maxHeight: { default: "100dvh", [PHONE]: "92dvh" },
    borderBottomLeftRadius: { default: 22, [PHONE]: 0 },
    borderBottomRightRadius: { default: 22, [PHONE]: 0 },
    borderTopLeftRadius: { default: 22, [PHONE]: 28 },
    borderTopRightRadius: { default: 22, [PHONE]: 28 },
    paddingBottom: { default: 0, [PHONE]: "env(safe-area-inset-bottom)" },
    outline: "none",
    animationName: { default: enterSide, [PHONE]: enterUp },
    animationDuration: { default: "240ms", [PHONE]: "320ms" },
    animationTimingFunction: { default: "ease-out", [PHONE]: "cubic-bezier(.32,.72,0,1)" },
    "::backdrop": { backgroundColor: "rgba(12,12,14,.32)" },
  },
  // Layout lives here, never on the <dialog>, so a closed dialog stays hidden.
  inner: { display: "flex", flexDirection: "column", width: "100%", height: "100%", minHeight: 0, maxHeight: "inherit" },
  grab: { display: { default: "none", [PHONE]: "flex" }, justifyContent: "center", paddingTop: 10, paddingBottom: 4 },
  grabber: { width: 40, height: 5, borderRadius: 999, backgroundColor: "#E4E4E8" },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
    paddingTop: { default: 22, [PHONE]: 6 },
    paddingBottom: { default: 14, [PHONE]: 10 },
    paddingInline: { default: 24, [PHONE]: 20 },
  },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: { default: 22, [PHONE]: 20 }, fontWeight: { default: 400, [PHONE]: 600 }, letterSpacing: "-0.02em" },
  subtitle: { margin: 0, fontSize: 13, color: "#66666C" },
  close: {
    boxSizing: "border-box",
    display: "inline-grid",
    placeItems: "center",
    width: { default: 34, [PHONE]: 44 },
    height: { default: 34, [PHONE]: 44 },
    flexShrink: 0,
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E6E6EA",
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F5F5F7" },
    color: "#0C0C0E",
    cursor: "pointer",
    outlineColor: "#1754EA",
    outlineOffset: 2,
  },
  body: {
    flexGrow: 1,
    flexShrink: 1,
    minHeight: 0,
    overflowY: "auto",
    overscrollBehavior: "contain",
    paddingTop: 6,
    paddingBottom: { default: 24, [PHONE]: 20 },
    paddingInline: { default: 24, [PHONE]: 20 },
    display: "grid",
    alignContent: "start",
    gap: 16,
  },
  lede: { margin: 0, fontSize: 14, lineHeight: 1.45 },
  facts: { margin: 0, display: "grid" },
  fact: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, paddingBlock: 10, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "#EFEFF2" },
  dt: { fontSize: 13, color: "#66666C", flexShrink: 0 },
  dd: { margin: 0, fontSize: 14, textAlign: "right", fontVariantNumeric: "tabular-nums" },
  pill: { display: "inline-flex", alignItems: "center", paddingInline: 8, paddingBlock: 2, borderRadius: 999, fontSize: 12.5, fontWeight: 600 },
  positive: { backgroundColor: "#E4F7EA", color: "#13803A" },
  warning: { backgroundColor: "#FDEED9", color: "#8C5410" },
  critical: { backgroundColor: "#FCE8F1", color: "#C2255C" },
  foot: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
    paddingBlock: 14,
    paddingInline: { default: 24, [PHONE]: 20 },
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#EFEFF2",
  },
  button: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: { default: 42, [PHONE]: 48 },
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: { default: 14, [PHONE]: 15 },
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.97)" },
    outlineColor: "#1754EA",
    outlineOffset: 2,
  },
  outline: { borderColor: "#E6E6EA", backgroundColor: { default: "#FFFFFF", ":hover": "#F5F5F7" }, color: "#0C0C0E" },
  cta: { paddingRight: 5, gap: 12, backgroundColor: { default: "#0C0C0E", ":hover": "#2A2A2E" }, color: "#FFFFFF" },
  arrow: { display: "inline-grid", placeItems: "center", width: 32, height: 32, borderRadius: 999, backgroundColor: "#FFFFFF", color: "#0C0C0E" },
})

const PILL = { positive: styles.positive, warning: styles.warning, critical: styles.critical, neutral: styles.positive }
