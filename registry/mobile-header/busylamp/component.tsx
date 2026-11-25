"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import type { MobileHeaderProps } from "../_contract"

/** Phone nav bar (photo, round action) over a two-tone large title, on the gray canvas with a warm bloom. */
export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  const i = title.indexOf(" ")
  const head = i < 0 ? title : title.slice(0, i)
  const rest = i < 0 ? "" : title.slice(i)
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        <img src={user.avatar} alt={user.name} width={36} height={36} {...stylex.props(styles.avatar)} />
        {action ? (
          <button type="button" aria-label={action} title={action} onClick={onAction} {...stylex.props(styles.round)}>
            <HugeiconsIcon icon={Add01Icon} size={18} strokeWidth={1.6} aria-hidden />
          </button>
        ) : null}
      </div>
      <div {...stylex.props(styles.titles)}>
        <h1 {...stylex.props(styles.h1)}>
          {head}
          {rest ? <span {...stylex.props(styles.rest)}>{rest}</span> : null}
        </h1>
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
    gap: 10,
    paddingTop: 6,
    paddingBottom: 14,
    paddingInline: 0,
    backgroundColor: "#E3E4E6",
    backgroundImage: "radial-gradient(70% 90% at 100% 0%, rgba(242,196,107,.75) 0%, rgba(242,196,107,.3) 45%, rgba(242,196,107,0) 100%)",
    color: "#111214",
    fontFamily: "inherit",
    overflow: "hidden",
  },
  bar: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 44, paddingInline: 14 },
  avatar: { width: 36, height: 36, marginInline: 4, borderRadius: "50%", objectFit: "cover", backgroundColor: "#FAFAFA" },
  round: {
    display: "inline-grid",
    placeItems: "center",
    width: 44,
    height: 44,
    padding: 0,
    borderWidth: 0,
    borderRadius: "50%",
    backgroundColor: { default: "#FAFAFA", ":hover": "#FFFFFF" },
    color: "#111214",
    cursor: "pointer",
    outlineColor: "#111214",
    outlineOffset: 2,
    transform: { default: null, ":active": "scale(0.97)" },
  },
  titles: { display: "grid", gap: 6, paddingInline: 16 },
  h1: { margin: 0, fontSize: 34, fontWeight: 700, lineHeight: 1.02, letterSpacing: "-0.035em", textWrap: "balance" },
  rest: { color: "#5D5F66", fontWeight: 500 },
  meta: { margin: 0, fontSize: 14, color: "#5D5F66" },
})
