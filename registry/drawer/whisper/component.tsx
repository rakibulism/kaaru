"use client"

import { useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

const PHONE = "@media (max-width: 860px)"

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
  const drag = useRef<{ y: number; id: number } | null>(null)
  const [dy, setDy] = useState(0)
  const modal = presentation === "modal"

  useEffect(() => {
    const el = ref.current
    if (!modal || !el) return
    if (open && !el.open) {
      setDy(0)
      el.showModal()
    }
    if (!open && el.open) el.close()
  }, [open, modal])

  const close = () => onOpenChange(false)

  const onDown = (e: ReactPointerEvent) => {
    drag.current = { y: e.clientY, id: e.pointerId }
    try {
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    } catch {
      /* pointer already gone */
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

  const sheet = (
    <div {...stylex.props(styles.sheet, modal && styles.sheetModal, dy > 0 && styles.dragging, styles.offset(dy))}>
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
        <button type="button" aria-label="Close" title="Close" onClick={close} {...stylex.props(styles.close)}>
          <HugeiconsIcon icon={Cancel01Icon} size={17} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.lede)}>{lede}</p> : null}
        <dl {...stylex.props(styles.stats)}>
          {rows.map((r) => (
            <Stat key={r.id} row={r} />
          ))}
        </dl>
      </div>
      {primaryAction || secondaryAction ? (
        <footer {...stylex.props(styles.foot)}>
          {secondaryAction ? (
            <button type="button" onClick={() => { onSecondaryAction?.(); onOpenChange(false) }} {...stylex.props(styles.button, styles.ghost)}>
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

  if (!modal) {
    if (!open) return null
    return (
      <section aria-labelledby={titleId} {...stylex.props(styles.inline)}>
        {sheet}
      </section>
    )
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      {...stylex.props(styles.dialog)}
    >
      {sheet}
    </dialog>
  )
}

function Stat({ row }: { row: DrawerRow }) {
  const tone = row.tone ?? "neutral"
  return (
    <div {...stylex.props(styles.stat)}>
      <dt {...stylex.props(styles.statHead)}>
        <span aria-hidden {...stylex.props(styles.dot, styles[`dot_${tone}`])} />
        {row.label}
      </dt>
      <dd {...stylex.props(styles.statVal, styles[`val_${tone}`])}>{row.value}</dd>
    </div>
  )
}

const enterSide = stylex.keyframes({ from: { transform: "translateX(24px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })
const enterUp = stylex.keyframes({ from: { transform: "translateY(100%)" }, to: { transform: "none" } })

const styles = stylex.create({
  dialog: {
    padding: { default: 12, [PHONE]: 0 },
    margin: { default: "0 0 0 auto", [PHONE]: "auto 0 0 0" },
    width: { default: "min(484px, 100vw)", [PHONE]: "100%" },
    maxWidth: "100vw",
    height: { default: "100dvh", [PHONE]: "auto" },
    maxHeight: { default: "100dvh", [PHONE]: "92dvh" },
    borderWidth: 0,
    backgroundColor: "transparent",
    overflow: "visible",
    boxSizing: "border-box",
    fontFamily: "inherit",
    "::backdrop": { backgroundColor: "rgba(21,20,42,.36)" },
  },
  inline: { width: "100%", maxWidth: 460, fontFamily: "inherit" },
  sheet: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    minWidth: 0,
    backgroundColor: "#F7F7FA",
    color: "#15142A",
    borderRadius: 28,
    overflow: "hidden",
    boxSizing: "border-box",
    fontFamily: "inherit",
  },
  sheetModal: {
    height: { default: "100%", [PHONE]: "auto" },
    maxHeight: { default: "none", [PHONE]: "92dvh" },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E2E2E9",
    borderBottomLeftRadius: { default: 28, [PHONE]: 0 },
    borderBottomRightRadius: { default: 28, [PHONE]: 0 },
    paddingBottom: { default: 0, [PHONE]: "env(safe-area-inset-bottom)" },
    animationName: { default: enterSide, [PHONE]: enterUp },
    animationDuration: { default: "220ms", [PHONE]: "320ms" },
    animationTimingFunction: { default: "ease-out", [PHONE]: "cubic-bezier(.32,.72,0,1)" },
    transitionProperty: "transform",
    transitionDuration: "240ms",
    transitionTimingFunction: "cubic-bezier(.32,.72,0,1)",
  },
  dragging: { transitionDuration: "0ms" },
  offset: (dy: number) => ({ transform: dy > 0 ? `translateY(${dy}px)` : null }),
  grab: { display: { default: "none", [PHONE]: "flex" }, justifyContent: "center", paddingTop: 8, paddingBottom: 2, touchAction: "none", cursor: "grab" },
  grabber: { width: 40, height: 5, borderRadius: 999, backgroundColor: "#9A99AB", opacity: 0.6 },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
    paddingTop: { default: 20, [PHONE]: 8 },
    paddingBottom: { default: 16, [PHONE]: 8 },
    paddingInline: { default: 24, [PHONE]: 20 },
  },
  headText: { display: "grid", gap: 3, minWidth: 0 },
  title: { margin: 0, fontSize: 20, fontWeight: 400, letterSpacing: "-0.01em" },
  subtitle: { margin: 0, fontSize: 13, color: "#5D5C70" },
  close: {
    display: "inline-grid",
    placeItems: "center",
    width: { default: 40, [PHONE]: 44 },
    height: { default: 40, [PHONE]: 44 },
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#17162B", ":hover": "#2B2A45" },
    color: "#FFFFFF",
    cursor: "pointer",
    outlineColor: "#1E63E0",
    outlineOffset: 2,
  },
  body: {
    flexGrow: 1,
    overflowY: "auto",
    overscrollBehavior: "contain",
    display: "grid",
    alignContent: "start",
    gap: 16,
    paddingTop: 4,
    paddingBottom: { default: 24, [PHONE]: 20 },
    paddingInline: { default: 24, [PHONE]: 20 },
  },
  lede: { margin: 0, fontSize: 14, lineHeight: 1.45, color: "#5D5C70" },
  stats: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8, margin: 0 },
  stat: { display: "grid", gap: 6, padding: 14, borderRadius: 18, backgroundColor: "#FFFFFF", minWidth: 0 },
  statHead: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#5D5C70" },
  statVal: { margin: 0, fontSize: 30, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums", overflowWrap: "anywhere" },
  dot: { width: 8, height: 8, flexShrink: 0, borderRadius: 999, boxSizing: "border-box" },
  dot_positive: { backgroundColor: "#33A065" },
  dot_warning: { backgroundColor: "#E5A23A" },
  dot_critical: { backgroundColor: "#2F7CF6" },
  dot_neutral: { borderWidth: 2, borderStyle: "solid", borderColor: "#8C8BA3" },
  val_positive: { color: "#15142A" },
  val_warning: { color: "#8F5E00" },
  val_critical: { color: "#1D5FD0" },
  val_neutral: { color: "#15142A" },
  foot: {
    display: "flex",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
    paddingBlock: 16,
    paddingInline: { default: 24, [PHONE]: 20 },
    backgroundColor: "#FFFFFF",
  },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: { default: 40, [PHONE]: 44 },
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: { default: 14, [PHONE]: 15 },
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transform: { default: null, ":active": "scale(.97)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    outlineColor: "#1E63E0",
    outlineOffset: 2,
  },
  ghost: { backgroundColor: { default: "transparent", ":hover": "#F1F1F5" }, color: "#15142A" },
  solid: { backgroundColor: { default: "#1E63E0", ":hover": "#1A56C4" }, color: "#FFFFFF" },
})
