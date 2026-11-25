"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

/** iOS large title on the warm canvas: a toolbar row with a round ink action and a square photo, then the title. */
export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        <span {...stylex.props(styles.side)}>
          {action ? (
            <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
              <HugeiconsIcon icon={Add01Icon} size={18} strokeWidth={1.8} aria-hidden />
              {action}
            </button>
          ) : null}
          <img src={user.avatar} alt={user.name} width={36} height={36} {...stylex.props(styles.avatar)} />
        </span>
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
    gap: 4,
    paddingTop: 6,
    paddingBottom: 12,
    paddingInline: 16,
    backgroundColor: "#EEEEEB",
    color: "#0A0A0A",
    fontFamily: "inherit",
  },
  bar: { display: "flex", alignItems: "center", justifyContent: "flex-end", minHeight: 56, gap: 8 },
  side: { display: "flex", alignItems: "center", gap: 8, minWidth: 0 },
  action: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 44,
    paddingLeft: 14,
    paddingRight: 18,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "#0A0A0A",
    color: "#FFFFFF",
    font: "inherit",
    fontSize: 15,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.94)" },
  },
  avatar: { width: 36, height: 36, borderRadius: 12, objectFit: "cover", backgroundColor: "#FFFFFF", flexShrink: 0 },
  titles: { display: "grid", gap: 4, minWidth: 0 },
  h1: { margin: 0, fontSize: 34, fontWeight: 600, letterSpacing: "-0.025em", lineHeight: 1.05, overflowWrap: "anywhere" },
  meta: { margin: 0, fontSize: 15, color: "#62625C" },
})
