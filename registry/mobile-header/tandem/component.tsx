"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

/** Two pills in series: the mark, drawn in the current text color. */
function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden focusable="false">
      <path d="M6 4h8a4 4 0 0 1 0 8H6a4 4 0 0 1 0-8z" fill="currentColor" />
      <path d="M10 12h8a4 4 0 0 1 0 8h-8a4 4 0 0 1 0-8z" fill="currentColor" />
    </svg>
  )
}

/** iOS-style phone header: mark on the left, a gray pill action and a round photo on the right, then a large thin title. */
export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(s.root)}>
      <div {...stylex.props(s.bar)}>
        <span {...stylex.props(s.mark)}>
          <Mark />
        </span>
        <div {...stylex.props(s.right)}>
          {action ? (
            <button type="button" onClick={onAction} {...stylex.props(s.action)}>
              <HugeiconsIcon icon={Add01Icon} size={17} strokeWidth={1.6} aria-hidden />
              {action}
            </button>
          ) : null}
          <img src={user.avatar} alt={user.name} title={user.name} width={38} height={38} {...stylex.props(s.avatar)} />
        </div>
      </div>
      <div {...stylex.props(s.title)}>
        <h1 {...stylex.props(s.h1)}>{title}</h1>
        {subtitle ? <p {...stylex.props(s.meta)}>{subtitle}</p> : null}
      </div>
    </header>
  )
}

const s = stylex.create({
  root: {
    display: "grid",
    gap: 14,
    width: "100%",
    paddingTop: 8,
    paddingBottom: 16,
    paddingInline: 16,
    backgroundColor: "#F2F1F6",
    color: "#0B0B0F",
    fontFamily: "inherit",
  },
  bar: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 38 },
  mark: { display: "inline-flex", color: "#0B0B0F" },
  right: { display: "flex", alignItems: "center", gap: 8 },
  action: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 38,
    paddingInline: 14,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#E8E7EE", ":active": "#DCDBE2" },
    color: "#0B0B0F",
    font: "inherit",
    fontSize: 15,
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    transform: { default: null, ":active": "scale(.96)" },
    transitionProperty: "transform, background-color",
    transitionDuration: "120ms",
    outlineColor: "#7000FF",
    outlineOffset: 2,
  },
  avatar: { width: 38, height: 38, borderRadius: 999, objectFit: "cover", backgroundColor: "#90FF00", flexShrink: 0 },
  title: { display: "grid", gap: 6, minWidth: 0 },
  h1: { margin: 0, fontSize: 40, fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 1 },
  meta: { margin: 0, fontSize: 14, color: "#5E5D63" },
})
