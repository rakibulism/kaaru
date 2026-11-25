"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

const PHONE = "@media (max-width: 520px)"

/** A frosted side sheet: big light title, soft hairline rows with status dots, a ghost and an ink pill at the foot. */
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
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h2 id={titleId} {...stylex.props(styles.title)}>
            {title}
          </h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        <button type="button" aria-label="Close" title="Close" onClick={() => onOpenChange(false)} {...stylex.props(styles.close)}>
          <HugeiconsIcon icon={Cancel01Icon} size={17} strokeWidth={1.6} aria-hidden />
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
        <span aria-hidden {...stylex.props(styles.dot, DOT[tone])} />
        {row.value}
      </dd>
    </div>
  )
}

const enter = stylex.keyframes({ from: { transform: "translateX(24px)", opacity: 0 }, to: { transform: "none", opacity: 1 } })

const styles = stylex.create({
  sheet: {
    boxSizing: "border-box",
    padding: 0,
    backgroundColor: "rgba(255,255,255,.9)",
    backdropFilter: "blur(28px) saturate(1.4)",
    WebkitBackdropFilter: "blur(28px) saturate(1.4)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#E4E4E4",
    borderRadius: 22,
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  inline: { width: "min(460px, 100%)", maxWidth: "100%", minHeight: 520, display: "flex" },
  modal: {
    position: "fixed",
    insetBlock: { default: 12, [PHONE]: 0 },
    insetInlineEnd: { default: 12, [PHONE]: 0 },
    insetInlineStart: "auto",
    margin: 0,
    width: { default: "min(460px, calc(100vw - 24px))", [PHONE]: "100vw" },
    maxWidth: "100vw",
    height: { default: "calc(100dvh - 24px)", [PHONE]: "100dvh" },
    maxHeight: "100dvh",
    borderRadius: { default: 22, [PHONE]: 0 },
    outline: "none",
    animationName: enter,
    animationDuration: "240ms",
    animationTimingFunction: "ease-out",
    "::backdrop": { backgroundColor: "rgba(10,10,10,.22)" },
  },
  // Layout lives here, never on the <dialog>, so a closed dialog stays hidden.
  inner: { display: "flex", flexDirection: "column", width: "100%", height: "100%", minHeight: 0 },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
    paddingBlock: 20,
    paddingInline: 24,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#EFEFEF",
  },
  headText: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 22, fontWeight: 400, letterSpacing: "-0.01em" },
  subtitle: { margin: 0, fontSize: 13, fontWeight: 300, color: "#5A5A5A" },
  close: {
    display: "inline-grid",
    placeItems: "center",
    width: 40,
    height: 40,
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#F1F1F1", ":hover": "#E7E7E7" },
    color: "#0A0A0A",
    cursor: "pointer",
  },
  body: { flexGrow: 1, overflowY: "auto", padding: 24, display: "grid", alignContent: "start", gap: 16 },
  lede: { margin: 0, fontSize: 14, lineHeight: 1.5, fontWeight: 300 },
  rows: { margin: 0, display: "grid" },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingBlock: 12,
    borderTopWidth: { default: 1, ":first-child": 0 },
    borderTopStyle: "solid",
    borderTopColor: "#E4E4E4",
  },
  dt: { fontSize: 13, color: "#5A5A5A" },
  dd: { margin: 0, display: "inline-flex", alignItems: "center", gap: 8, fontSize: 18, fontWeight: 300, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" },
  dot: { width: 7, height: 7, borderRadius: 999, flexShrink: 0 },
  dotOk: { backgroundColor: "#76FB91", outlineWidth: 1, outlineStyle: "solid", outlineColor: "#0A0A0A" },
  dotWarn: { backgroundColor: "#D9EB7A", outlineWidth: 1, outlineStyle: "solid", outlineColor: "#0A0A0A" },
  dotBad: { backgroundColor: "#F54E46" },
  dotNeutral: { backgroundColor: "#C9C9C9" },
  foot: {
    display: "flex",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
    paddingBlock: 16,
    paddingInline: 24,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#EFEFEF",
  },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 40,
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.98)" },
  },
  ghost: { backgroundColor: { default: "transparent", ":hover": "#F1F1F1" }, color: "#0A0A0A" },
  solid: { backgroundColor: { default: "#0A0A0A", ":hover": "#2A2A2A" }, color: "#FFFFFF" },
})

const DOT = { positive: styles.dotOk, warning: styles.dotWarn, critical: styles.dotBad, neutral: styles.dotNeutral }
