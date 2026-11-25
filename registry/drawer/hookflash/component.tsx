"use client"

import { useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * Desktop: a frosted blush sheet floating 12px off the right edge with 28px corners. Phone: an iOS
 * bottom sheet with a grabber, 32px top corners and swipe-down to dismiss. Rows sit on one white
 * tile with small status pills; the footer pairs a ghost button with a burnt-black pill.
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
  const dialogRef = useRef<HTMLDialogElement>(null)
  const drag = useRef<{ y: number; id: number } | null>(null)
  const [dy, setDy] = useState(0)
  const titleId = useId()
  const modal = presentation === "modal"

  useEffect(() => {
    if (!modal) return
    const d = dialogRef.current
    if (!d) return
    if (open && !d.open) {
      setDy(0)
      d.showModal()
    } else if (!open && d.open) d.close()
  }, [open, modal])

  const close = () => onOpenChange(false)

  const onDown = (e: ReactPointerEvent) => {
    drag.current = { y: e.clientY, id: e.pointerId }
    try {
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    } catch {
      /* dragging still works without capture */
    }
  }
  const onMove = (e: ReactPointerEvent) => {
    if (drag.current?.id === e.pointerId) setDy(Math.max(0, e.clientY - drag.current.y))
  }
  const onUp = (e: ReactPointerEvent) => {
    if (drag.current?.id !== e.pointerId) return
    drag.current = null
    if (dy > 90) close()
    setDy(0)
  }

  const content = (
    <div {...stylex.props(styles.inner)}>
      {modal ? (
        <div aria-hidden onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} {...stylex.props(styles.grab)}>
          <span {...stylex.props(styles.grabber)} />
        </div>
      ) : null}
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 id={titleId} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        <button type="button" aria-label="Close" title="Close" onClick={close} {...stylex.props(styles.btn, styles.outline, styles.round)}>
          <HugeiconsIcon icon={Cancel01Icon} size={17} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.lede)}>{lede}</p> : null}
        <ul {...stylex.props(styles.rows)}>
          {rows.map((r: DrawerRow) => {
            const tone = r.tone ?? "neutral"
            return (
              <li key={r.id} {...stylex.props(styles.row)}>
                <span {...stylex.props(styles.rowLabel)}>{r.label}</span>
                <span {...stylex.props(styles.tag, styles[tone])}>{r.value}</span>
              </li>
            )
          })}
        </ul>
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
                close()
              }}
              {...stylex.props(styles.btn, styles.solid)}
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
      <div role="dialog" aria-labelledby={titleId} {...stylex.props(styles.sheet, styles.inline)}>
        {content}
      </div>
    )
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      {...stylex.props(styles.sheet, styles.modal, dy > 0 && styles.dragging, styles.offset(dy))}
    >
      {content}
    </dialog>
  )
}

const enterSide = stylex.keyframes({ from: { transform: "translateX(24px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })
const enterUp = stylex.keyframes({ from: { transform: "translateY(100%)" }, to: { transform: "none" } })

const styles = stylex.create({
  sheet: {
    boxSizing: "border-box",
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.7)",
    backgroundColor: "rgba(255,247,243,.9)",
    backdropFilter: "blur(32px) saturate(160%)",
    WebkitBackdropFilter: "blur(32px) saturate(160%)",
    color: "#1E1214",
    fontFamily: "inherit",
  },
  inline: { width: "min(440px, 100%)", borderRadius: 28 },
  modal: {
    position: "fixed",
    marginBlock: { default: 12, [PHONE]: 0 },
    marginInlineStart: { default: "auto", [PHONE]: 0 },
    marginInlineEnd: { default: 12, [PHONE]: 0 },
    top: { default: 0, [PHONE]: "auto" },
    bottom: 0,
    width: { default: "min(440px, calc(100vw - 24px))", [PHONE]: "100%" },
    maxWidth: "100vw",
    height: { default: "calc(100dvh - 24px)", [PHONE]: "auto" },
    maxHeight: { default: "calc(100dvh - 24px)", [PHONE]: "92dvh" },
    borderRadius: { default: 28, [PHONE]: "32px 32px 0 0" },
    paddingBottom: { default: 0, [PHONE]: "env(safe-area-inset-bottom)" },
    outline: "none",
    animationName: { default: enterSide, [PHONE]: enterUp },
    animationDuration: { default: "260ms", [PHONE]: "340ms" },
    animationTimingFunction: "cubic-bezier(.32,.72,0,1)",
    transitionProperty: "transform",
    transitionDuration: "240ms",
    transitionTimingFunction: "cubic-bezier(.32,.72,0,1)",
    "::backdrop": { backgroundColor: "rgba(30,18,20,.32)", backdropFilter: "blur(2px)" },
  },
  dragging: { transitionDuration: "0ms" },
  offset: (dy: number) => ({ transform: dy > 0 ? `translateY(${dy}px)` : null }),
  // Layout lives on an inner wrapper so a closed <dialog> stays hidden.
  inner: { display: "flex", flexDirection: "column", height: "100%", maxHeight: "inherit", minHeight: 0 },
  grab: { display: { default: "none", [PHONE]: "flex" }, justifyContent: "center", paddingTop: 10, paddingBottom: 2, touchAction: "none", cursor: "grab" },
  grabber: { width: 40, height: 5, borderRadius: 999, backgroundColor: "rgba(30,18,20,.22)" },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
    paddingTop: { default: 22, [PHONE]: 10 },
    paddingBottom: { default: 8, [PHONE]: 6 },
    paddingInline: { default: 26, [PHONE]: 20 },
  },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: { default: 24, [PHONE]: 22 }, fontWeight: 400, letterSpacing: "-0.01em", lineHeight: 1.2 },
  subtitle: { margin: 0, fontSize: 13, color: "#5E4A4C" },
  body: {
    flexGrow: 1,
    overflowY: "auto",
    overscrollBehavior: "contain",
    paddingTop: 12,
    paddingBottom: { default: 26, [PHONE]: 20 },
    paddingInline: { default: 26, [PHONE]: 20 },
    display: "grid",
    alignContent: "start",
    gap: 18,
  },
  lede: { margin: 0, fontSize: 14, lineHeight: 1.5, color: "#5E4A4C" },
  rows: { display: "grid", margin: 0, paddingBlock: 0, paddingInline: 4, listStyle: "none", borderRadius: 20, backgroundColor: "#FFFFFF" },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    minHeight: 60,
    paddingBlock: 8,
    paddingInline: 12,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "rgba(90,40,30,.08)",
    fontSize: 14,
    fontWeight: 500,
  },
  rowLabel: { minWidth: 0 },
  tag: {
    display: "inline-flex",
    alignItems: "center",
    height: 24,
    paddingInline: 10,
    boxSizing: "border-box",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
    flexShrink: 0,
  },
  positive: { backgroundColor: "#1F1315", color: "#FFF4EE" },
  warning: { backgroundColor: "transparent", borderWidth: 1, borderStyle: "dashed", borderColor: "#9A8587", color: "#5E4A4C" },
  critical: { backgroundColor: "#FF7A3D", color: "#1E1214" },
  neutral: { backgroundColor: "rgba(90,40,30,.07)", color: "#5E4A4C" },
  foot: {
    display: "flex",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
    paddingBlock: 16,
    paddingInline: { default: 26, [PHONE]: 20 },
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "rgba(90,40,30,.08)",
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    flexShrink: 0,
    height: { default: 42, [PHONE]: 46 },
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: { default: 14, [PHONE]: 15 },
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.97)" },
    outlineColor: "#1E1214",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  solid: { backgroundColor: { default: "#1F1315", ":hover": "#3A2326" }, color: "#FFFFFF" },
  outline: {
    backgroundColor: { default: "rgba(90,40,30,.07)", ":hover": "rgba(90,40,30,.12)" },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.35)",
    color: "#1E1214",
  },
  ghost: { backgroundColor: { default: "transparent", ":hover": "rgba(90,40,30,.07)" }, color: "#1E1214" },
  round: { width: { default: 42, [PHONE]: 46 }, paddingInline: 0 },
})
