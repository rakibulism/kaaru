"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

/** Phone header: a frosted action pill and the person's photo up top, then a soft context line over a big light title. */
export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.top)}>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.pill)}>
            <HugeiconsIcon icon={Add01Icon} size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>{action}</span>
          </button>
        ) : null}
        <img src={user.avatar} alt={user.name} width={40} height={40} {...stylex.props(styles.avatar)} />
      </div>
      <div {...stylex.props(styles.titleBlock)}>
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
    paddingInline: 16,
    paddingTop: "calc(env(safe-area-inset-top, 0px) + 12px)",
    paddingBottom: 12,
    backgroundColor: "#dadce0",
    color: "#0f1114",
    fontFamily: "inherit",
  },
  top: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, minHeight: 40 },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 40,
    paddingInline: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.75)",
    backgroundColor: { default: "rgba(255,255,255,.42)", ":hover": "rgba(255,255,255,.72)" },
    backdropFilter: "blur(14px)",
    whiteSpace: "nowrap",
    color: "#0f1114",
    font: "inherit",
    fontSize: 14,
    cursor: "pointer",
    outlineColor: "#0f1114",
    outlineOffset: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
  },
  avatar: { display: "block", flexShrink: 0, borderRadius: "50%", objectFit: "cover", backgroundColor: "#eef0f1" },
  titleBlock: { display: "grid", gap: 2, minWidth: 0 },
  subtitle: { margin: 0, fontSize: 15, color: "#5d6168" },
  title: {
    margin: 0,
    fontSize: 44,
    fontWeight: 400,
    letterSpacing: "-0.035em",
    lineHeight: 1,
    color: "#0f1114",
    overflowWrap: "anywhere",
  },
})
