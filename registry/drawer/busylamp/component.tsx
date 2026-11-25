"use client"

import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import type { DrawerProps, DrawerRow } from "../_contract"

type Tone = NonNullable<DrawerRow["tone"]>

/** Side drawer on desktop, bottom sheet on phones: mono kicker, two-tone title, stat tiles with lamps, pill footer. */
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

  const sp = title.indexOf(" ")
  const content = (
    <div {...stylex.props(styles.inner)}>
      <span aria-hidden {...stylex.props(styles.grab)}>
        <span {...stylex.props(styles.grabber)} />
      </span>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <p {...stylex.props(styles.kicker)}>{subtitle}</p>
          <h2 id={titleId} {...stylex.props(styles.title)}>
            {sp < 0 ? title : title.slice(0, sp)}
            {sp < 0 ? null : <span {...stylex.props(styles.rest)}>{title.slice(sp)}</span>}
          </h2>
        </div>
        <button type="button" aria-label="Close" title="Close" onClick={() => onOpenChange(false)} {...stylex.props(styles.close)}>
          <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.6} aria-hidden />
        </button>
      </header>
      <div {...stylex.props(styles.body)}>
        {lede ? <p {...stylex.props(styles.lede)}>{lede}</p> : null}
        <dl {...stylex.props(styles.stats)}>
          {rows.map((r) => (
            <div key={r.id} {...stylex.props(styles.stat)}>
              <dt {...stylex.props(styles.statLabel)}>
                <span aria-hidden {...stylex.props(styles.lamp, styles[(r.tone ?? "neutral") as Tone])} />
                {r.label}
              </dt>
              <dd {...stylex.props(styles.statValue)}>{r.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {primaryAction || secondaryAction ? (
        <footer {...stylex.props(styles.foot)}>
          {secondaryAction ? (
            <button type="button" onClick={() => { onSecondaryAction?.(); onOpenChange(false) }} {...stylex.props(styles.btn, styles.outline)}>
              {secondaryAction}
            </button>
          ) : null}
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.btn, styles.ink)}>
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
    borderColor: "#DCDDE0",
    backgroundColor: "#FAFAFA",
    color: "#111214",
    fontFamily: "inherit",
    overflow: "hidden",
  },
  inline: { width: "min(480px, 100%)", borderRadius: 28 },
  modal: {
    width: { default: "min(480px, calc(100vw - 24px))", [PHONE]: "100%" },
    maxWidth: "100%",
    height: { default: "calc(100dvh - 24px)", [PHONE]: "auto" },
    maxHeight: { default: "calc(100dvh - 24px)", [PHONE]: "92dvh" },
    marginTop: { default: 12, [PHONE]: "auto" },
    marginBottom: { default: 12, [PHONE]: 0 },
    marginRight: { default: 12, [PHONE]: 0 },
    marginLeft: { default: "auto", [PHONE]: 0 },
    borderRadius: { default: 28, [PHONE]: "32px 32px 0 0" },
    borderWidth: { default: 1, [PHONE]: 0 },
    "::backdrop": { backgroundColor: "rgba(17,18,20,.38)" },
  },
  inner: { display: "flex", flexDirection: "column", height: "100%", maxHeight: "inherit" },
  grab: { display: { default: "none", [PHONE]: "flex" }, justifyContent: "center", paddingTop: 8, paddingBottom: 6, flexShrink: 0 },
  grabber: { width: 40, height: 5, borderRadius: 999, backgroundColor: "#A9ABB1" },
  head: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
    flexShrink: 0,
    paddingTop: { default: 26, [PHONE]: 6 },
    paddingBottom: 6,
    paddingInline: { default: 28, [PHONE]: 20 },
  },
  titles: { display: "grid", gap: 6, minWidth: 0 },
  kicker: {
    margin: 0,
    fontFamily: '"Geist Mono", ui-monospace, Menlo, monospace',
    fontSize: 11,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#5D5F66",
    lineHeight: 1.3,
  },
  title: { margin: 0, fontSize: 24, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em", textWrap: "balance" },
  rest: { color: "#5D5F66", fontWeight: 500 },
  close: {
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    width: { default: 32, [PHONE]: 44 },
    height: { default: 32, [PHONE]: 44 },
    padding: 0,
    borderWidth: 0,
    borderRadius: "50%",
    backgroundColor: { default: "#F0F0F1", ":hover": "#E6E7E9" },
    color: "#111214",
    cursor: "pointer",
    outlineColor: "#111214",
    outlineOffset: 2,
  },
  body: {
    flexGrow: 1,
    minHeight: 0,
    overflowY: "auto",
    overscrollBehavior: "contain",
    display: "grid",
    alignContent: "start",
    gap: 18,
    paddingBlock: 14,
    paddingInline: { default: 28, [PHONE]: 20 },
  },
  lede: { margin: 0, fontSize: 14, lineHeight: 1.4, color: "#5D5F66" },
  stats: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10, margin: 0 },
  stat: { display: "grid", gap: 4, padding: 16, borderRadius: 20, backgroundColor: "#F0F0F1", minWidth: 0 },
  statLabel: { display: "flex", alignItems: "center", gap: 6, fontSize: 14, lineHeight: 1.4, color: "#5D5F66" },
  statValue: { margin: 0, fontSize: 26, fontWeight: 600, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" },
  lamp: { boxSizing: "border-box", display: "inline-block", flexShrink: 0, width: 8, height: 8, borderRadius: "50%" },
  positive: { backgroundColor: "#2CD74B" },
  warning: { backgroundColor: "#F5A524" },
  critical: { backgroundColor: "#FA9687" },
  neutral: { borderWidth: 2, borderStyle: "solid", borderColor: "#B9BBC1" },
  foot: {
    display: "flex",
    gap: 8,
    justifyContent: "flex-end",
    flexWrap: "wrap",
    flexShrink: 0,
    paddingBlock: 16,
    paddingInline: { default: 28, [PHONE]: 20 },
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#EAEBED",
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: { default: 40, [PHONE]: 44 },
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: 999,
    font: "inherit",
    fontSize: 14,
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#111214",
    outlineOffset: 2,
    transform: { default: null, ":active": "scale(0.97)" },
  },
  ink: { backgroundColor: { default: "#111214", ":hover": "#2A2C31" }, borderColor: "transparent", color: "#FFFFFF" },
  outline: { backgroundColor: { default: "transparent", ":hover": "#F0F0F1" }, borderColor: "#DCDDE0", color: "#111214" },
})
