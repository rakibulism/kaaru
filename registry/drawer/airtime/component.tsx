"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

type Tone = NonNullable<DrawerRow["tone"]>

/** Charcoal side panel (bottom sheet on phones): two-tone title, a grouped receipt of label and value lines, light and outline pills. */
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

  const content = (
    <div {...stylex.props(styles.inner)}>
      <span aria-hidden {...stylex.props(styles.grab)}>
        <span {...stylex.props(styles.grabber)} />
      </span>
      <header {...stylex.props(styles.head)}>
        <h2 id={titleId} {...stylex.props(styles.title)}>
          <span>{title}</span>
          <span {...stylex.props(styles.quiet)}>{subtitle}</span>
        </h2>
        <button type="button" aria-label="Close" title="Close" onClick={() => onOpenChange(false)} {...stylex.props(styles.close)}>
          <HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={1.5} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.p)}>{lede}</p> : null}
        <dl {...stylex.props(styles.lines)}>
          {rows.map((r) => (
            <div key={r.id} {...stylex.props(styles.line)}>
              <dt {...stylex.props(styles.dt)}>{r.label}</dt>
              <dd {...stylex.props(styles.dd)}>
                <span aria-hidden {...stylex.props(styles.dot, styles[(r.tone ?? "neutral") as Tone])} />
                {r.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {primaryAction || secondaryAction ? (
        <footer {...stylex.props(styles.foot)}>
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.pill, styles.ink)}>
              {primaryAction}
            </button>
          ) : null}
          {secondaryAction ? (
            <button type="button" onClick={() => { onSecondaryAction?.(); onOpenChange(false) }} {...stylex.props(styles.pill, styles.outline)}>
              {secondaryAction}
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
        onOpenChange(false)
      }}
      onClose={() => onOpenChange(false)}
      onClick={(e) => e.target === e.currentTarget && onOpenChange(false)}
      {...stylex.props(styles.panel, styles.modal)}
    >
      {content}
    </dialog>
  )
}

const PHONE = "@media (max-width: 860px)"

const styles = stylex.create({
  panel: {
    boxSizing: "border-box",
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#33333A",
    backgroundColor: "#18181B",
    color: "#F4F4F6",
    fontFamily: "inherit",
    overflow: "hidden",
  },
  inline: { width: "min(440px, 100%)", borderRadius: 28 },
  modal: {
    width: { default: "min(440px, calc(100vw - 32px))", [PHONE]: "100%" },
    maxWidth: "100%",
    height: { default: "calc(100dvh - 32px)", [PHONE]: "auto" },
    maxHeight: { default: "calc(100dvh - 32px)", [PHONE]: "64dvh" },
    marginTop: { default: 16, [PHONE]: "auto" },
    marginBottom: { default: 16, [PHONE]: 0 },
    marginRight: { default: 16, [PHONE]: 0 },
    marginLeft: { default: "auto", [PHONE]: 0 },
    borderRadius: { default: 28, [PHONE]: "32px 32px 0 0" },
    borderWidth: { default: 1, [PHONE]: 0 },
    "::backdrop": { backgroundColor: "rgba(0,0,0,.6)", backdropFilter: "blur(2px)" },
  },
  inner: { display: "flex", flexDirection: "column", height: "100%", maxHeight: "inherit" },
  grab: { display: { default: "none", [PHONE]: "flex" }, justifyContent: "center", alignItems: "center", height: 26, flexShrink: 0 },
  grabber: { width: 40, height: 5, borderRadius: 999, backgroundColor: "#33333A" },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
    flexShrink: 0,
    paddingTop: { default: 24, [PHONE]: 2 },
    paddingBottom: 12,
    paddingInline: { default: 24, [PHONE]: 20 },
  },
  title: { display: "flex", flexDirection: "column", minWidth: 0, margin: 0, fontSize: 22, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.15 },
  quiet: { color: "#8E8E98" },
  close: {
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    width: 40,
    height: 40,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#222226", ":hover": "#2C2C31" },
    color: "#F4F4F6",
    cursor: "pointer",
    outlineColor: "#DDF247",
    outlineOffset: 2,
  },
  body: {
    flexGrow: 1,
    flexShrink: 1,
    minHeight: 0,
    overflowY: "auto",
    overscrollBehavior: "contain",
    display: "grid",
    alignContent: "start",
    gap: 16,
    paddingTop: 4,
    paddingBottom: 24,
    paddingInline: { default: 24, [PHONE]: 20 },
  },
  p: { margin: 0, fontSize: 15, lineHeight: 1.45 },
  lines: { display: "grid", margin: 0, paddingInline: 16, borderRadius: 20, backgroundColor: "#222226" },
  line: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
    minHeight: 46,
    borderBottomWidth: { default: 1, ":last-child": 0 },
    borderBottomStyle: "solid",
    borderBottomColor: "#26262B",
    fontSize: 14,
  },
  dt: { color: "#A6A6B0" },
  dd: { display: "inline-flex", alignItems: "center", gap: 6, margin: 0, textAlign: "right", fontVariantNumeric: "tabular-nums" },
  dot: { width: 8, height: 8, flexShrink: 0, borderRadius: 999 },
  positive: { backgroundColor: "#48D07A" },
  warning: { backgroundColor: "#F3BD57" },
  critical: { backgroundColor: "#FF6FB1" },
  neutral: { backgroundColor: "#4C4C55" },
  foot: {
    display: "flex",
    gap: 8,
    flexWrap: "wrap",
    flexShrink: 0,
    paddingBlock: 14,
    paddingInline: { default: 24, [PHONE]: 20 },
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#26262B",
  },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: { default: 38, [PHONE]: 44 },
    paddingInline: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#DDF247",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(0.97)" },
  },
  ink: { backgroundColor: { default: "#F4F4F6", ":hover": "#D6D6DC" }, borderColor: "#F4F4F6", color: "#141416", fontWeight: 500 },
  outline: { backgroundColor: { default: "transparent", ":hover": "#222226" }, borderColor: "#33333A", color: "#F4F4F6" },
})
