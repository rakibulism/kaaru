"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        <span aria-hidden {...stylex.props(styles.mark)}>
          <span {...stylex.props(styles.square)} />
        </span>
        <span {...stylex.props(styles.right)}>
          {action ? (
            <button type="button" onClick={onAction} {...stylex.props(styles.chip)}>
              <HugeiconsIcon icon={Add01Icon} size={18} strokeWidth={1.6} aria-hidden />
              {action}
            </button>
          ) : null}
          <img src={user.avatar} alt={user.name} width={44} height={44} {...stylex.props(styles.avatar)} />
        </span>
      </div>
      <div {...stylex.props(styles.titles)}>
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
    paddingTop: 6,
    paddingBottom: 12,
    paddingInline: 16,
    backgroundColor: "#F6F6F6",
    color: "#1B1A1D",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.45,
  },
  bar: { display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 56 },
  mark: { display: "inline-grid", placeItems: "center", width: 44, height: 44, borderRadius: 999, backgroundColor: "#1B1A1D" },
  square: { width: 14, height: 14, borderRadius: 4, backgroundColor: "#FF6A00" },
  right: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8 },
  chip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 44,
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":hover": "#F2F2F3" },
    color: "#1B1A1D",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    outlineColor: "#FF6A00",
    outlineOffset: 3,
    transitionProperty: "transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.96)" },
  },
  avatar: { width: 44, height: 44, borderRadius: 999, objectFit: "cover", backgroundColor: "#FF6A00", flexShrink: 0 },
  titles: { display: "grid", gap: 4 },
  h1: { margin: 0, fontSize: 34, fontWeight: 500, letterSpacing: "-0.025em", lineHeight: 1.05 },
  sub: { margin: 0, fontSize: 15, color: "#6B6B70" },
})
