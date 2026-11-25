"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

/** iOS large-title bar: photo left, a black round "+" right, then a 34px title over a muted context line. */
export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        <img src={user.avatar} alt={user.name} width={36} height={36} {...stylex.props(styles.avatar)} />
        {action ? (
          <button type="button" aria-label={action} title={action} onClick={onAction} {...stylex.props(styles.add)}>
            <HugeiconsIcon icon={Add01Icon} size={21} strokeWidth={2} aria-hidden="true" />
          </button>
        ) : null}
      </div>
      <div {...stylex.props(styles.titleBlock)}>
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
        {subtitle ? <p {...stylex.props(styles.sub)}>{subtitle}</p> : null}
      </div>
    </header>
  )
}

const styles = stylex.create({
  root: {
    display: "grid",
    gap: 6,
    paddingInline: 16,
    paddingTop: "calc(6px + env(safe-area-inset-top, 0px))",
    paddingBottom: 16,
    backgroundColor: "#EDEEEF",
    color: "#151515",
    fontFamily: "inherit",
  },
  bar: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 50 },
  avatar: { display: "block", flexShrink: 0, borderRadius: 999, objectFit: "cover", backgroundColor: "#F3F3F4" },
  add: {
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    width: 44,
    height: 44,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#151515", ":hover": "#2C2C2C" },
    color: "#FFFFFF",
    cursor: "pointer",
    outlineColor: "#151515",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    transform: { default: null, ":active": "scale(.94)" },
    transitionProperty: "transform, background-color",
    transitionDuration: "140ms",
  },
  titleBlock: { display: "grid", gap: 6, minWidth: 0 },
  h1: { margin: 0, fontSize: 34, fontWeight: 400, letterSpacing: "-0.04em", lineHeight: 1.05, overflowWrap: "anywhere" },
  sub: { margin: 0, fontSize: 17, fontWeight: 500, letterSpacing: "-0.01em", color: "#5F6267" },
})
