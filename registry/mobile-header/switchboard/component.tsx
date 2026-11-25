"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(styles.head)}>
      <div {...stylex.props(styles.top)}>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
            <HugeiconsIcon icon={Add01Icon} size={16} strokeWidth={1.6} aria-hidden />
            {action}
          </button>
        ) : null}
        <img src={user.avatar} alt={user.name} title={user.name} width={36} height={36} {...stylex.props(styles.avatar)} />
      </div>
      <h1 {...stylex.props(styles.h1)}>{title}</h1>
      {subtitle ? (
        <p {...stylex.props(styles.sub)}>
          <span aria-hidden {...stylex.props(styles.dot)} />
          {subtitle}
        </p>
      ) : null}
    </header>
  )
}

const styles = stylex.create({
  head: {
    display: "grid",
    gap: 4,
    paddingTop: 8,
    paddingBottom: 12,
    paddingInline: 16,
    minWidth: 0,
    backgroundColor: "#141618",
    color: "#F2F4F3",
    fontFamily: "inherit",
  },
  top: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10, marginBottom: 6, minHeight: 36 },
  action: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 36,
    paddingInline: 14,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderTopColor: "rgba(255,255,255,0.07)",
    borderRadius: 999,
    backgroundColor: { default: "#2A2C2E", ":hover": "#373739" },
    color: "#F2F4F3",
    font: "inherit",
    fontSize: 14,
    cursor: "pointer",
    outlineColor: "#3DDC68",
    outlineOffset: 2,
  },
  avatar: { borderRadius: 999, objectFit: "cover", backgroundColor: "#2A2C2E", flexShrink: 0 },
  h1: { margin: 0, fontSize: 36, fontWeight: 400, letterSpacing: "-0.025em", lineHeight: 1.1, overflowWrap: "anywhere" },
  sub: { display: "flex", alignItems: "center", gap: 8, margin: 0, fontSize: 13, color: "#99A8A3" },
  dot: { width: 6, height: 6, flexShrink: 0, borderRadius: 999, backgroundColor: "#3DDC68" },
})
