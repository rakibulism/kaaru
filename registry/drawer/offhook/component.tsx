"use client"

import { useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * Desktop: a warm side sheet that slides in from the right, round white close button, a light
 * 24px title. Phone: an iOS bottom sheet with a grabber, 28px top corners and swipe-down to
 * dismiss. Rows sit on one white tile; each value is a pill whose dot shape follows its tone.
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
    if (dy > 90) onOpenChange(false)
    setDy(0)
  }

  const close = () => onOpenChange(false)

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
        <ul {...stylex.props(styles.list)}>
          {rows.map((r: DrawerRow) => {
            const tone = r.tone ?? "neutral"
            return (
              <li key={r.id} {...stylex.props(styles.row)}>
                <span {...stylex.props(styles.rowLabel)}>{r.label}</span>
                <span {...stylex.props(styles.pill, styles[`${tone}Pill`])}>
                  <span aria-hidden {...stylex.props(styles.dot, styles[`${tone}Dot`])} />
                  {r.value}
                </span>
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
    borderColor: "#FFFFFF",
    backgroundColor: "#F8F7F3",
    color: "#141312",
    fontFamily: "inherit",
  },
  inline: { width: "min(440px, 100%)", borderRadius: 28 },
  modal: {
    position: "fixed",
    marginBlock: 0,
    marginInlineStart: { default: "auto", [PHONE]: 0 },
    marginInlineEnd: 0,
    top: { default: 0, [PHONE]: "auto" },
    bottom: 0,
    width: { default: "min(440px, 100vw)", [PHONE]: "100%" },
    maxWidth: "100vw",
    height: { default: "100dvh", [PHONE]: "auto" },
    maxHeight: { default: "100dvh", [PHONE]: "92dvh" },
    borderTopLeftRadius: 28,
    borderTopRightRadius: { default: 0, [PHONE]: 28 },
    borderBottomLeftRadius: { default: 28, [PHONE]: 0 },
    borderBottomRightRadius: 0,
    paddingBottom: { default: 0, [PHONE]: "env(safe-area-inset-bottom)" },
    outline: "none",
    animationName: { default: enterSide, [PHONE]: enterUp },
    animationDuration: { default: "220ms", [PHONE]: "320ms" },
    animationTimingFunction: { default: "ease-out", [PHONE]: "cubic-bezier(.32,.72,0,1)" },
    transitionProperty: "transform",
    transitionDuration: "240ms",
    transitionTimingFunction: "cubic-bezier(.32,.72,0,1)",
    "::backdrop": { backgroundColor: "rgba(20,19,18,.32)" },
  },
  dragging: { transitionDuration: "0ms" },
  offset: (dy: number) => ({ transform: dy > 0 ? `translateY(${dy}px)` : null }),
  // Layout lives on an inner wrapper so a closed <dialog> stays hidden.
  inner: { display: "flex", flexDirection: "column", height: "100%", maxHeight: "inherit", minHeight: 0 },
  grab: {
    display: { default: "none", [PHONE]: "flex" },
    justifyContent: "center",
    paddingTop: 8,
    paddingBottom: 2,
    touchAction: "none",
    cursor: "grab",
  },
  grabber: { width: 40, height: 5, borderRadius: 999, backgroundColor: "#CFCCC3" },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
    paddingBlock: { default: 22, [PHONE]: 8 },
    paddingInline: { default: 24, [PHONE]: 20 },
  },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: { default: 24, [PHONE]: 20 }, fontWeight: 400, letterSpacing: "-0.015em", lineHeight: 1.2 },
  subtitle: { margin: 0, fontSize: 13, color: "#5F5D57" },
  body: {
    flexGrow: 1,
    overflowY: "auto",
    overscrollBehavior: "contain",
    paddingTop: 4,
    paddingBottom: { default: 24, [PHONE]: 20 },
    paddingInline: { default: 24, [PHONE]: 20 },
    display: "grid",
    alignContent: "start",
    gap: 14,
  },
  lede: { margin: 0, fontSize: 14, lineHeight: 1.5, color: "#5F5D57" },
  list: { display: "grid", margin: 0, padding: 0, paddingInline: 16, listStyle: "none", borderRadius: 18, backgroundColor: "#FFFFFF" },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    minHeight: 52,
    paddingBlock: 8,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "#ECEAE4",
    fontSize: 14,
  },
  rowLabel: { minWidth: 0 },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 26,
    paddingInline: 10,
    boxSizing: "border-box",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
    flexShrink: 0,
  },
  positivePill: { backgroundColor: "#E1EDDF", color: "#2F6B3A" },
  warningPill: { backgroundColor: "transparent", color: "#141312", borderWidth: 1, borderStyle: "solid", borderColor: "#E2E0D9" },
  criticalPill: { backgroundColor: "#F8E1DB", color: "#C2321E" },
  neutralPill: { backgroundColor: "#EDECE7", color: "#5F5D57" },
  dot: { width: 7, height: 7, flexShrink: 0, boxSizing: "border-box", borderRadius: 999 },
  positiveDot: { backgroundColor: "#2F6B3A" },
  warningDot: { borderWidth: 2, borderStyle: "solid", borderColor: "#141312", backgroundColor: "transparent" },
  criticalDot: { borderRadius: 2, backgroundColor: "#C2321E" },
  neutralDot: { backgroundColor: "#A09D95" },
  foot: {
    display: "flex",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
    paddingBlock: 16,
    paddingInline: { default: 24, [PHONE]: 20 },
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#E2E0D9",
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    flexShrink: 0,
    height: { default: 42, [PHONE]: 44 },
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
    outlineColor: "#E1382D",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  solid: { backgroundColor: { default: "#141312", ":hover": "#2E2C29" }, color: "#FFFFFF" },
  outline: { backgroundColor: { default: "#FFFFFF", ":hover": "#EDECE7" }, color: "#141312" },
  ghost: { backgroundColor: { default: "transparent", ":hover": "#EDECE7" }, color: "#141312" },
  round: { width: { default: 42, [PHONE]: 44 }, paddingInline: 0 },
})
