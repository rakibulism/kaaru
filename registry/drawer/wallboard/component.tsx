"use client"

import { useEffect, useRef, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

const PHONE = "@media (max-width: 860px)"
type Tone = NonNullable<DrawerRow["tone"]>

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
  const modal = presentation === "modal"

  useEffect(() => {
    const el = ref.current
    if (!modal || !el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open, modal])

  const close = () => onOpenChange(false)

  const panel: ReactNode = (
    <div {...stylex.props(styles.sheet, !modal && styles.inline)}>
      {modal ? (
        <div aria-hidden {...stylex.props(styles.grab)}>
          <span {...stylex.props(styles.grabber)} />
        </div>
      ) : null}
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 {...stylex.props(styles.title)}>
            <span aria-hidden {...stylex.props(styles.square)} />
            {title}
          </h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        <button type="button" aria-label="Close" title="Close" onClick={close} {...stylex.props(styles.close)}>
          <HugeiconsIcon icon={Cancel01Icon} size={17} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.p)}>{lede}</p> : null}
        <dl {...stylex.props(styles.stats)}>
          {rows.map((r) => {
            const tone: Tone = r.tone ?? "neutral"
            return (
              <div key={r.id} {...stylex.props(styles.stat)}>
                <dt {...stylex.props(styles.dt)}>
                  <span aria-hidden {...stylex.props(styles.dot, styles[tone], tone === "warning" && styles.ring, tone === "critical" && styles.sq)} />
                  {r.label}
                </dt>
                <dd {...stylex.props(styles.dd)}>{r.value}</dd>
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

  if (!modal) return open ? panel : null

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      {...stylex.props(styles.dialog)}
    >
      {panel}
    </dialog>
  )
}

const enterSide = stylex.keyframes({ from: { transform: "translateX(32px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })
const enterUp = stylex.keyframes({ from: { transform: "translateY(100%)" }, to: { transform: "none" } })

const styles = stylex.create({
  dialog: {
    position: "fixed",
    inset: 0,
    width: "100%",
    height: "100%",
    maxWidth: "none",
    maxHeight: "none",
    margin: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    "::backdrop": { backgroundColor: "rgba(27,26,29,.45)" },
  },
  sheet: {
    position: "absolute",
    top: { default: 12, [PHONE]: "auto" },
    right: { default: 12, [PHONE]: 0 },
    bottom: { default: 12, [PHONE]: 0 },
    left: { default: "auto", [PHONE]: 0 },
    display: "flex",
    flexDirection: "column",
    width: { default: "min(460px, calc(100vw - 24px))", [PHONE]: "100%" },
    maxHeight: { default: "none", [PHONE]: "80dvh" },
    backgroundColor: "#FFFFFF",
    color: "#1B1A1D",
    borderRadius: { default: 26, [PHONE]: 0 },
    borderTopLeftRadius: { default: 26, [PHONE]: 28 },
    borderTopRightRadius: { default: 26, [PHONE]: 28 },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E4E4E6",
    paddingBottom: { default: 0, [PHONE]: "env(safe-area-inset-bottom)" },
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
    animationName: { default: enterSide, [PHONE]: enterUp },
    animationDuration: { default: "220ms", [PHONE]: "340ms" },
    animationTimingFunction: { default: "ease-out", [PHONE]: "cubic-bezier(.32,.72,0,1)" },
  },
  inline: {
    position: "relative",
    top: "auto",
    right: "auto",
    bottom: "auto",
    left: "auto",
    width: "100%",
    maxWidth: 460,
    maxHeight: "none",
    borderRadius: 26,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    animationName: "none",
  },
  grab: { display: { default: "none", [PHONE]: "flex" }, justifyContent: "center", alignItems: "center", height: 24 },
  grabber: { width: 40, height: 5, borderRadius: 999, backgroundColor: "#E4E4E6" },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
    paddingTop: { default: 22, [PHONE]: 4 },
    paddingBottom: 14,
    paddingInline: { default: 24, [PHONE]: 20 },
  },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, display: "flex", alignItems: "center", gap: 10, fontSize: { default: 20, [PHONE]: 18 }, fontWeight: 400, letterSpacing: "-0.01em" },
  square: { width: 16, height: 16, flexShrink: 0, borderRadius: 5, backgroundColor: "#FF6A00" },
  subtitle: { margin: 0, fontSize: 13, color: "#6B6B70", paddingLeft: 26 },
  close: {
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E4E4E6",
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F2F2F3" },
    color: "#1B1A1D",
    cursor: "pointer",
    outlineColor: "#FF6A00",
    outlineOffset: 3,
  },
  body: {
    flexGrow: 1,
    flexShrink: 1,
    minHeight: 0,
    overflowY: "auto",
    overscrollBehavior: "contain",
    paddingTop: 4,
    paddingBottom: 20,
    paddingInline: { default: 24, [PHONE]: 20 },
    display: "grid",
    alignContent: "start",
    gap: 16,
  },
  p: { margin: 0, fontSize: 14, color: "#6B6B70", lineHeight: 1.45 },
  stats: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8, margin: 0 },
  stat: { display: "grid", gap: 2, padding: 10, borderRadius: 14, backgroundColor: "#F2F2F3", minWidth: 0 },
  dt: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#6B6B70" },
  dd: { margin: 0, fontSize: 16, fontWeight: 600, fontVariantNumeric: "tabular-nums" },
  dot: { width: 8, height: 8, flexShrink: 0, borderRadius: 999, backgroundColor: "currentColor" },
  ring: { backgroundColor: "transparent", borderWidth: 2, borderStyle: "solid", borderColor: "currentColor" },
  sq: { borderRadius: 2 },
  positive: { color: "#276B4D" },
  warning: { color: "#8A5A00" },
  critical: { color: "#C62D1F" },
  neutral: { color: "#A3A3A8" },
  foot: {
    display: "flex",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
    paddingBlock: 14,
    paddingInline: { default: 24, [PHONE]: 20 },
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#EEEEEF",
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 44,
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
    outlineColor: "#FF6A00",
    outlineOffset: 3,
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  solid: { backgroundColor: { default: "#1B1A1D", ":hover": "#38373B" }, color: "#FFFFFF" },
  ghost: { backgroundColor: { default: "transparent", ":hover": "#F2F2F3" }, color: "#1B1A1D" },
})
