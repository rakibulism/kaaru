"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * Desktop: a round white side sheet. Phone: an iOS bottom sheet with a grabber and 28px top corners.
 * Rows sit on dotted rules with square state tags; the foot is two even pills.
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
          <HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.lede)}>{lede}</p> : null}
        <dl {...stylex.props(styles.rows)}>
          {rows.map((r) => (
            <Row key={r.id} row={r} />
          ))}
        </dl>
      </div>
      {primaryAction || secondaryAction ? (
        <footer {...stylex.props(styles.foot, !(primaryAction && secondaryAction) && styles.footOne)}>
          {secondaryAction ? (
            <button type="button" onClick={() => { onSecondaryAction?.(); onOpenChange(false) }} {...stylex.props(styles.button, styles.outline)}>
              {secondaryAction}
            </button>
          ) : null}
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.button, styles.solid)}>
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
    <div {...stylex.props(styles.row)}>
      <dt {...stylex.props(styles.dt)}>{row.label}</dt>
      <dd {...stylex.props(styles.dd)}>
        <span {...stylex.props(styles.value)}>{row.value}</span>
        <span aria-hidden {...stylex.props(styles.tag, TAG[tone])} />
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
    borderColor: "#EBEBE7",
    borderRadius: 22,
    color: "#0A0A0A",
    fontFamily: "inherit",
    overflow: "hidden",
  },
  inline: { width: "min(460px, 100%)", maxWidth: "100%", minHeight: 520, display: "flex" },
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
    animationDuration: "340ms",
    animationTimingFunction: "cubic-bezier(.32,.72,0,1)",
    "::backdrop": { backgroundColor: "rgba(10,10,10,.36)" },
  },
  // Layout lives here, never on the <dialog>, so a closed dialog stays hidden.
  inner: { display: "flex", flexDirection: "column", width: "100%", height: "100%", minHeight: 0, maxHeight: "inherit" },
  grab: { display: { default: "none", [PHONE]: "flex" }, justifyContent: "center", paddingTop: 8, paddingBottom: 2 },
  grabber: { width: 40, height: 5, borderRadius: 999, backgroundColor: "#E3E3DE" },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
    paddingTop: { default: 24, [PHONE]: 8 },
    paddingBottom: 8,
    paddingInline: { default: 28, [PHONE]: 20 },
  },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: { default: 24, [PHONE]: 22 }, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.2 },
  subtitle: { margin: 0, fontSize: 13, color: "#62625C" },
  close: {
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#F4F4F1", ":hover": "#EAEAE6" },
    color: "#0A0A0A",
    cursor: "pointer",
  },
  body: { flexGrow: 1, minHeight: 0, overflowY: "auto", overscrollBehavior: "contain", paddingBlock: 16, paddingInline: { default: 28, [PHONE]: 20 }, display: "grid", alignContent: "start", gap: 18 },
  lede: { margin: 0, fontSize: 15, lineHeight: 1.45, color: "#0A0A0A" },
  rows: { margin: 0, display: "grid" },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    minHeight: 48,
    fontSize: 14,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "dotted",
    borderTopColor: "#DCDCD7",
  },
  dt: { color: "#62625C" },
  dd: { margin: 0, display: "inline-flex", alignItems: "center", gap: 10 },
  value: { fontSize: 22, fontWeight: 300, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  tag: { boxSizing: "border-box", width: 10, height: 10, borderRadius: 2, borderWidth: 1, borderStyle: "solid", borderColor: "#0A0A0A" },
  positive: { backgroundColor: "#F1F42B" },
  warning: { backgroundImage: "repeating-linear-gradient(90deg, #0A0A0A 0 1px, transparent 1px 3px)", backgroundColor: "#FFFFFF" },
  critical: { backgroundColor: "#0A0A0A" },
  neutral: { backgroundColor: "#CFCFC9", borderColor: "#CFCFC9" },
  foot: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, paddingBlock: 16, paddingInline: { default: 28, [PHONE]: 20 } },
  footOne: { gridTemplateColumns: "1fr" },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 0,
    height: { default: 44, [PHONE]: 48 },
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 15,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  outline: { backgroundColor: { default: "#F4F4F1", ":hover": "#EAEAE6" }, color: "#0A0A0A" },
  solid: { backgroundColor: { default: "#0A0A0A", ":hover": "#2A2A2A" }, color: "#FFFFFF" },
})

const TAG = { positive: styles.positive, warning: styles.warning, critical: styles.critical, neutral: styles.neutral }
