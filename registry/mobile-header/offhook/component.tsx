"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

/**
 * iOS large-title header on the warm canvas: a slim bar with round white controls and the
 * account photo, then the big light title and its date line.
 */
export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
            <HugeiconsIcon icon={Add01Icon} size={18} strokeWidth={1.8} aria-hidden />
            {action}
          </button>
        ) : null}
        <img src={user.avatar} alt={user.name} width={44} height={44} {...stylex.props(styles.avatar)} />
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
    display: "grid",
    gap: 10,
    paddingTop: "calc(6px + env(safe-area-inset-top))",
    paddingBottom: 14,
    paddingInline: 16,
    backgroundColor: "#EEEDE8",
    color: "#141312",
    fontFamily: "inherit",
  },
  bar: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, minHeight: 50 },
  action: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 44,
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#EDECE7" },
    color: "#141312",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    transform: { default: null, ":active": "scale(.97)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    outlineColor: "#141312",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  avatar: { width: 44, height: 44, borderRadius: 999, objectFit: "cover", backgroundColor: "#E1DFD8" },
  titles: { display: "grid", gap: 10, minWidth: 0 },
  h1: { margin: 0, fontSize: 40, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, overflowWrap: "anywhere" },
  meta: { margin: 0, fontSize: 14, color: "#5F5D57" },
})
