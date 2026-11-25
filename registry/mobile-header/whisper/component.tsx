"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
            <HugeiconsIcon icon={Add01Icon} size={18} strokeWidth={1.6} aria-hidden />
            {action}
          </button>
        ) : null}
        <img src={user.avatar} alt={user.name} width={44} height={44} {...stylex.props(styles.avatar)} />
      </div>
      <div {...stylex.props(styles.title)}>
        {subtitle ? <p {...stylex.props(styles.crumb)}>{subtitle}</p> : null}
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
      </div>
    </header>
  )
}

const styles = stylex.create({
  root: {
    display: "grid",
    gap: 10,
    paddingTop: 6,
    paddingBottom: 14,
    paddingInline: 16,
    backgroundColor: "#ECECF0",
    color: "#15142A",
    fontFamily: "inherit",
  },
  bar: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, minHeight: 56 },
  action: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 44,
    paddingLeft: 12,
    paddingRight: 16,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#FFFFFF", ":active": "#F1F1F5" },
    color: "#15142A",
    font: "inherit",
    fontSize: 15,
    fontWeight: 500,
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    transform: { default: null, ":active": "scale(.97)" },
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    outlineColor: "#1E63E0",
    outlineOffset: 2,
  },
  avatar: { display: "block", width: 44, height: 44, borderRadius: 999, objectFit: "cover", backgroundColor: "#17162B" },
  title: { display: "grid", gap: 2, minWidth: 0 },
  crumb: { margin: 0, fontSize: 14, color: "#3E3D52" },
  h1: { margin: 0, fontSize: 40, fontWeight: 300, letterSpacing: "-0.04em", lineHeight: 0.98, overflowWrap: "anywhere" },
})
