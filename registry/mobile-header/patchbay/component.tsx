"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

/**
 * Phone nav bar, clear over the page: a round photo on lemon and a hairline capsule action,
 * then the large thin title and its date line.
 */
export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        <img src={user.avatar} alt={user.name} width={44} height={44} {...stylex.props(styles.avatar)} />
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
            <HugeiconsIcon icon={Add01Icon} size={18} strokeWidth={1.6} aria-hidden />
            {action}
          </button>
        ) : null}
      </div>
      <div {...stylex.props(styles.text)}>
        {subtitle ? <p {...stylex.props(styles.subtitle)}>{subtitle}</p> : null}
        <h1 {...stylex.props(styles.title)}>{title}</h1>
      </div>
    </header>
  )
}

const styles = stylex.create({
  root: {
    display: "grid",
    gap: 18,
    width: "100%",
    boxSizing: "border-box",
    paddingTop: "calc(6px + env(safe-area-inset-top))",
    paddingBottom: 12,
    paddingInline: 16,
    color: "#141316",
    fontFamily: "inherit",
  },
  bar: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 56 },
  avatar: { width: 44, height: 44, borderRadius: 999, backgroundColor: "#FFF35E", objectFit: "cover", flexShrink: 0 },
  action: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 44,
    paddingInline: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#D6D2DA",
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "rgba(20,19,22,.05)" },
    color: "#141316",
    font: "inherit",
    fontSize: 15,
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    outlineColor: "#D42E74",
    outlineOffset: 3,
    transitionProperty: "transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.95)" },
  },
  text: { display: "grid", gap: 6, minWidth: 0 },
  subtitle: { margin: 0, fontSize: 14, color: "#66626C" },
  title: { margin: 0, fontSize: 44, fontWeight: 300, letterSpacing: "-0.035em", lineHeight: 1, overflowWrap: "anywhere" },
})
