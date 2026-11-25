"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

/** The iOS nav bar on a black canvas, then a large bold title. */
export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
            <HugeiconsIcon icon={Add01Icon} size={15} strokeWidth={1.8} aria-hidden />
            {action}
          </button>
        ) : null}
        <img src={user.avatar} alt={user.name} title={user.name} width={36} height={36} {...stylex.props(styles.avatar)} />
      </div>
      <div {...stylex.props(styles.titles)}>
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
        {subtitle ? <p {...stylex.props(styles.sub)}>{subtitle}</p> : null}
      </div>
    </header>
  )
}

const styles = stylex.create({
  root: { display: "grid", gap: 6, paddingInline: 16, paddingBottom: 12, backgroundColor: "#101010", color: "#ffffff", fontFamily: "inherit" },
  bar: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, minHeight: 56 },
  action: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 36,
    paddingInline: 14,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#333333", ":hover": "#404040" },
    color: "#ffffff",
    font: "inherit",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    outlineColor: "#d7ff00",
    outlineOffset: 2,
  },
  avatar: { display: "block", width: 36, height: 36, borderRadius: 999, objectFit: "cover", backgroundColor: "#e9e2d4", flexShrink: 0 },
  titles: { display: "grid", gap: 4, minWidth: 0 },
  h1: { margin: 0, fontSize: 34, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05, overflowWrap: "anywhere" },
  sub: { margin: 0, fontSize: 15, fontWeight: 500, color: "#9e9e9e" },
})
