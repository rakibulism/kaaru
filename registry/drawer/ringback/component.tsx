"use client"

import { useEffect, useRef, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

type Tone = NonNullable<DrawerRow["tone"]>
const WORD: Record<Tone, string> = { positive: "good", warning: "watch", critical: "needs action", neutral: "" }

/** A white side sheet with big rounded leading corners, a light title, hairline rows and a lime primary. */
export function Drawer({ open, onOpenChange, title, subtitle, lede, rows, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction, presentation = "modal" }: DrawerProps) {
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
    <div {...stylex.props(styles.sheet, modal ? styles.sheetModal : styles.sheetInline)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        <button type="button" aria-label="Close" title="Close" onClick={close} {...stylex.props(styles.close)}>
          <HugeiconsIcon icon={Cancel01Icon} size={17} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.p)}>{lede}</p> : null}
        <dl {...stylex.props(styles.list)}>
          {rows.map((r) => {
            const tone: Tone = r.tone ?? "neutral"
            return (
              <div key={r.id} {...stylex.props(styles.row)}>
                <dt {...stylex.props(styles.dt)}>
                  <span aria-hidden {...stylex.props(styles.dot, styles[tone])} />
                  {r.label}
                  {WORD[tone] ? <span {...stylex.props(styles.sr)}>, {WORD[tone]}</span> : null}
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
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      {...stylex.props(styles.dialog)}
    >
      {panel}
    </dialog>
  )
}

const enter = stylex.keyframes({ from: { transform: "translateX(24px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })

const styles = stylex.create({
  dialog: {
    position: "fixed",
    inset: 0,
    width: "100vw",
    height: "100dvh",
    maxWidth: "none",
    maxHeight: "none",
    margin: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    "::backdrop": { backgroundColor: "rgba(11,13,14,.28)", backdropFilter: "blur(6px)" },
  },
  sheet: {
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#FFFFFF",
    color: "#0B0D0E",
    fontFamily: "inherit",
    borderTopLeftRadius: 28,
    borderBottomLeftRadius: 28,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E3E6EB",
  },
  sheetModal: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    width: "min(440px, 100vw)",
    borderRightWidth: 0,
    animationName: { default: enter, "@media (prefers-reduced-motion: reduce)": "none" },
    animationDuration: "220ms",
    animationTimingFunction: "ease-out",
  },
  sheetInline: { width: "100%", maxWidth: 440, minHeight: 520, borderTopRightRadius: 28, borderBottomRightRadius: 28 },
  head: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    paddingBlock: 20,
    paddingInline: 24,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#EDEFF3",
  },
  headText: { display: "grid", gap: 2, minWidth: 0 },
  title: { margin: 0, fontSize: 22, fontWeight: 300, letterSpacing: "-0.01em" },
  subtitle: { margin: 0, fontSize: 13, color: "#5F646C" },
  close: {
    display: "inline-grid",
    placeItems: "center",
    width: 42,
    height: 42,
    flexShrink: 0,
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E3E6EB",
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#EEF0F4" },
    color: "#0B0D0E",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  body: { flexGrow: 1, overflowY: "auto", padding: 24, display: "grid", alignContent: "start", gap: 16 },
  p: { margin: 0, fontSize: 14, lineHeight: 1.5, color: "#5F646C" },
  list: { margin: 0, display: "grid", padding: 14, borderRadius: 20, backgroundColor: "#EEF0F4" },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingBlock: 10,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "#E3E6EB",
  },
  dt: { display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, color: "#5F646C", minWidth: 0 },
  dd: { margin: 0, fontSize: 18, fontWeight: 300, letterSpacing: "-0.01em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  dot: { width: 8, height: 8, borderRadius: 999, flexShrink: 0 },
  positive: { backgroundColor: "#C3FF00", borderWidth: 1, borderStyle: "solid", borderColor: "#0B0D0E" },
  warning: { borderWidth: 1.5, borderStyle: "solid", borderColor: "#F04820" },
  critical: { backgroundColor: "#F04820" },
  neutral: { borderWidth: 1.5, borderStyle: "solid", borderColor: "#9AA0A8" },
  foot: {
    display: "flex",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
    paddingBlock: 16,
    paddingInline: 24,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#EDEFF3",
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 42,
    paddingInline: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transform: { default: null, ":active": "scale(.98)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
  },
  ghost: { backgroundColor: { default: "transparent", ":hover": "#EEF0F4" }, color: "#0B0D0E" },
  solid: { backgroundColor: { default: "#C3FF00", ":hover": "#B2EB00" }, color: "#0B0D0E" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
