"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

/** iOS large title on the pale canvas: the admin's photo on the left, a round ink "+" on the right, then a bold 34px title. */
export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        <img src={user.avatar} alt={user.name} width={44} height={44} {...stylex.props(styles.avatar)} />
        {action ? (
          <button type="button" onClick={onAction} aria-label={action} title={action} {...stylex.props(styles.round)}>
            <HugeiconsIcon icon={Add01Icon} size={20} strokeWidth={2} aria-hidden />
          </button>
        ) : null}
      </div>
      <div {...stylex.props(styles.titles)}>
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
        {subtitle ? <p {...stylex.props(styles.meta)}>{subtitle}</p> : null}
      </div>
    </header>
  )
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    width: "100%",
    display: "grid",
    gap: 6,
    paddingTop: 6,
    paddingBottom: 14,
    paddingInline: 16,
    backgroundColor: "#EFEFF1",
    color: "#0C0C0E",
    fontFamily: "inherit",
  },
  bar: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 56 },
  avatar: { width: 44, height: 44, borderRadius: 999, objectFit: "cover", backgroundColor: "#EBFE64", flexShrink: 0 },
  round: {
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    flexShrink: 0,
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#0C0C0E",
    borderRadius: 999,
    backgroundColor: "#0C0C0E",
    color: "#FFFFFF",
    cursor: "pointer",
    transitionProperty: "transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.94)" },
    outlineColor: "#1754EA",
    outlineOffset: 2,
  },
  titles: { display: "grid", gap: 4, minWidth: 0 },
  h1: { margin: 0, fontSize: 34, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.05, overflowWrap: "anywhere" },
  meta: { margin: 0, fontSize: 13, color: "#66666C" },
})
