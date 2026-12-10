"use client"

import { useEffect, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { PlusSignIcon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

/**
 * An iOS frame on white: a translucent 48px bar on a half-pixel hairline that takes the small title
 * once the large one scrolls under it, a quiet gray pill for the action, the person's photo, and a
 * 32px semibold large title with one muted line beneath.
 */
export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    const el = titleRef.current
    if (!el || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(([e]) => setCollapsed(!e.isIntersecting), { rootMargin: "-52px 0px 0px 0px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        <span />
        <span aria-hidden={!collapsed} {...stylex.props(styles.small, collapsed && styles.smallOn)}>
          {title}
        </span>
        <span {...stylex.props(styles.end)}>
          {action ? (
            <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
              <HugeiconsIcon icon={PlusSignIcon} size={15} strokeWidth={1.6} aria-hidden />
              {action}
            </button>
          ) : null}
          <span {...stylex.props(styles.me)} title={user.name}>
            <img src={user.avatar} alt={user.name} width={28} height={28} {...stylex.props(styles.avatar)} />
          </span>
        </span>
      </div>
      <div {...stylex.props(styles.large)}>
        <h1 ref={titleRef} {...stylex.props(styles.title)}>
          {title}
        </h1>
        {subtitle ? <p {...stylex.props(styles.subtitle)}>{subtitle}</p> : null}
      </div>
    </div>
  )
}

const styles = stylex.create({
  root: { width: "100%", backgroundColor: "#FFFFFF", color: "#2A3342", fontFamily: "inherit" },
  bar: {
    boxSizing: "border-box",
    display: "grid",
    gridTemplateColumns: "1fr auto 1fr",
    alignItems: "center",
    gap: 8,
    position: "sticky",
    top: 0,
    zIndex: 20,
    height: "calc(48px + env(safe-area-inset-top))",
    paddingTop: "env(safe-area-inset-top)",
    paddingInline: 10,
    backgroundColor: "rgba(255,255,255,.86)",
    backdropFilter: "saturate(180%) blur(18px)",
    WebkitBackdropFilter: "saturate(180%) blur(18px)",
    borderBottomWidth: 0.5,
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(42, 51, 66, 0.075)",
  },
  small: {
    maxWidth: "40vw",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontSize: 15,
    fontWeight: 600,
    opacity: 0,
    transform: "translateY(4px)",
    transitionProperty: "opacity, transform",
    transitionDuration: "220ms",
    transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)",
  },
  smallOn: { opacity: 1, transform: "none" },
  end: { display: "flex", alignItems: "center", justifySelf: "end", gap: 2 },
  action: {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    height: 32,
    paddingInlineStart: 10,
    paddingInlineEnd: 12,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#F4F4F5", ":hover": "#ECECEE" },
    color: "#2A3342",
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#3284F6",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  me: { display: "flex", padding: 6 },
  avatar: { width: 28, height: 28, borderRadius: 999, objectFit: "cover", backgroundColor: "#F4F4F5" },
  large: { display: "grid", gap: 2, paddingTop: 10, paddingBottom: 14, paddingInline: 16 },
  title: { margin: 0, fontSize: 32, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.12 },
  subtitle: { margin: 0, fontSize: 13, color: "#5E6673", lineHeight: 1.4 },
})
