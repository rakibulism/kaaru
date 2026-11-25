"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

/** Phone header over a low pastel wash: photo on the left, a lime pill on the right, and a light large title with a softer second line. */
export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        <img src={user.avatar} alt={user.name} width={36} height={36} {...stylex.props(styles.avatar)} />
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.pill)}>
            <span aria-hidden {...stylex.props(styles.pillIcon)}>
              <HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={2} />
            </span>
            {action}
          </button>
        ) : null}
      </div>
      <h1 {...stylex.props(styles.h1)}>
        <span>{title}</span>
        {subtitle ? <span {...stylex.props(styles.quiet)}>{subtitle}</span> : null}
      </h1>
    </header>
  )
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    width: "100%",
    display: "grid",
    gap: 14,
    paddingTop: 6,
    paddingBottom: 20,
    paddingInline: 16,
    backgroundColor: "#0E0E10",
    backgroundImage:
      "radial-gradient(70% 70% at 10% 0%, rgba(247,227,161,.22) 0%, transparent 65%), radial-gradient(70% 80% at 100% 10%, rgba(246,152,200,.24) 0%, transparent 65%), radial-gradient(60% 60% at 60% 60%, rgba(169,195,242,.10) 0%, transparent 70%), linear-gradient(180deg, #17121A, #0E0E10)",
    color: "#F4F4F6",
    fontFamily: "inherit",
  },
  bar: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 44 },
  avatar: { width: 36, height: 36, marginInline: 4, borderRadius: 999, objectFit: "cover", backgroundImage: "linear-gradient(135deg, #F6C1DD, #F7E3A1)" },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 44,
    paddingLeft: 8,
    paddingRight: 14,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#DDF247", ":hover": "#C4DD1F" },
    color: "#141416",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    outlineColor: "#F4F4F6",
    outlineOffset: 2,
    transform: { default: null, ":active": "scale(.97)" },
  },
  pillIcon: { display: "inline-grid", placeItems: "center", width: 28, height: 28, borderRadius: 999, backgroundColor: "#141416", color: "#DDF247" },
  h1: { display: "flex", flexDirection: "column", margin: 0, fontSize: 34, fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1.04 },
  quiet: { marginTop: 6, fontSize: 22, fontWeight: 300, letterSpacing: "-0.02em", color: "#D6D6DC" },
})
