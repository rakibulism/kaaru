"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

/**
 * The iOS large-title header: a clear bar with a burnt-black capsule on the right (the action as a
 * round glass button, then the person's photo), and under it the big thin title in the page's voice.
 */
export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        <span {...stylex.props(styles.capsule)}>
          {action ? (
            <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
              <span aria-hidden {...stylex.props(styles.actionIcon)}>
                <HugeiconsIcon icon={Add01Icon} size={18} strokeWidth={1.6} />
              </span>
              {action}
            </button>
          ) : null}
          <img src={user.avatar} alt={user.name} width={40} height={40} {...stylex.props(styles.avatar)} />
        </span>
      </div>
      <div {...stylex.props(styles.titleBlock)}>
        <h1 {...stylex.props(styles.title)}>{title}</h1>
        {subtitle ? <p {...stylex.props(styles.subtitle)}>{subtitle}</p> : null}
      </div>
    </header>
  )
}

const styles = stylex.create({
  root: { boxSizing: "border-box", display: "grid", gap: 10, width: "100%", paddingInline: 16, paddingTop: 8, paddingBottom: 12, color: "#1E1214", fontFamily: "inherit" },
  bar: { display: "flex", justifyContent: "flex-end", alignItems: "center", minHeight: 56 },
  capsule: { display: "flex", alignItems: "center", gap: 4, padding: 4, borderRadius: 999, backgroundColor: "#1F1315", color: "#FFF4EE" },
  action: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 40,
    paddingLeft: 4,
    paddingRight: 14,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "rgba(255,255,255,.08)", ":hover": "rgba(255,255,255,.14)" },
    color: "#FFF4EE",
    font: "inherit",
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
    transform: { default: null, ":active": "scale(.96)" },
    transitionProperty: "transform, background-color",
    transitionDuration: "160ms",
    outlineColor: "#FF7A3D",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  actionIcon: { display: "inline-grid", placeItems: "center", width: 32, height: 32, borderRadius: 999, backgroundColor: "#FF7A3D", color: "#1E1214" },
  avatar: { width: 40, height: 40, borderRadius: 999, objectFit: "cover", backgroundColor: "#FF7A3D", flexShrink: 0 },
  titleBlock: { display: "grid", gap: 8, minWidth: 0 },
  title: { margin: 0, fontSize: 44, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 0.95, overflowWrap: "anywhere" },
  subtitle: { margin: 0, fontSize: 14, color: "#5E4A4C" },
})
