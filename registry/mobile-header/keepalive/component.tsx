"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

/** The phone header over the sky: mark tile, a round black action and the photo, then the large title. */
export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        <span aria-hidden {...stylex.props(styles.mark)}>
          <svg width={22} height={22} viewBox="0 0 24 24">
            <circle cx={6.5} cy={6.5} r={4.5} fill="currentColor" opacity={0.32} />
            <circle cx={17.5} cy={6.5} r={4.5} fill="currentColor" opacity={0.32} />
            <circle cx={6.5} cy={17.5} r={4.5} fill="currentColor" opacity={0.32} />
            <circle cx={17.5} cy={17.5} r={4.5} fill="currentColor" />
          </svg>
        </span>
        <span {...stylex.props(styles.right)}>
          {action ? (
            <button type="button" aria-label={action} title={action} onClick={onAction} {...stylex.props(styles.action)}>
              <HugeiconsIcon icon={Add01Icon} size={20} strokeWidth={1.6} aria-hidden />
            </button>
          ) : null}
          <img src={user.avatar} alt={user.name} width={40} height={40} {...stylex.props(styles.avatar)} />
        </span>
      </div>
      <div {...stylex.props(styles.text)}>
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
        {subtitle ? <p {...stylex.props(styles.meta)}>{subtitle}</p> : null}
      </div>
    </header>
  )
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "grid",
    gap: 18,
    width: "100%",
    paddingTop: 6,
    paddingBottom: 22,
    paddingInline: 16,
    backgroundImage: "linear-gradient(180deg, #88A7BA 0px, #A3B9CB 120px, #DCE6EC 100%)",
    color: "#111111",
    fontFamily: "inherit",
  },
  bar: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 52 },
  mark: { display: "inline-grid", placeItems: "center", width: 40, height: 40, borderRadius: 13, backgroundColor: "#1A1A1C", color: "#DCFF44" },
  right: { display: "flex", alignItems: "center", gap: 8 },
  action: {
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    padding: 0,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: "#111111",
    color: "#FFFFFF",
    cursor: "pointer",
    outlineOffset: 2,
    transitionProperty: "transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.94)" },
  },
  avatar: { boxSizing: "border-box", width: 40, height: 40, borderRadius: 999, objectFit: "cover", backgroundColor: "#DCFF44", borderWidth: 2, borderStyle: "solid", borderColor: "#FFFFFF" },
  text: { display: "grid", gap: 6, minWidth: 0 },
  h1: { margin: 0, fontSize: 36, fontWeight: 600, letterSpacing: "-0.025em", lineHeight: 1.05, overflowWrap: "anywhere" },
  meta: { margin: 0, fontSize: 14, color: "#2E3A42" },
})
