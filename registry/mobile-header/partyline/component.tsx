"use client"

import * as stylex from "@stylexjs/stylex"

import type { MobileHeaderProps } from "../_contract"

/** The iOS nav bar on near-black: a clear bar with the green action and your photo, then the large title. */
export function MobileHeader({ title, subtitle, user, action, onAction }: MobileHeaderProps) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.bar)}>
        <span aria-hidden {...stylex.props(styles.small)}>
          {title}
        </span>
        <span {...stylex.props(styles.right)}>
          {action ? (
            <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
              {action}
            </button>
          ) : null}
          <img src={user.avatar} alt={user.name} title={user.name} width={36} height={36} {...stylex.props(styles.avatar)} />
        </span>
      </div>
      <div {...stylex.props(styles.large)}>
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
        {subtitle ? <p {...stylex.props(styles.sub)}>{subtitle}</p> : null}
      </div>
    </header>
  )
}

const styles = stylex.create({
  root: { boxSizing: "border-box", width: "100%", paddingBottom: 16, backgroundColor: "#0B0A0D", color: "#F5F4F2", fontFamily: "inherit" },
  bar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    minHeight: 56,
    paddingInline: 16,
    paddingTop: "calc(6px + env(safe-area-inset-top))",
    paddingBottom: 6,
  },
  // Hidden until the large title scrolls away; kept for layout like the native bar.
  small: { fontSize: 17, fontWeight: 500, opacity: 0 },
  right: { display: "flex", alignItems: "center", gap: 8 },
  action: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 44,
    minWidth: 44,
    paddingInline: 16,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#6ECC64", ":active": "#83D87A" },
    color: "#0B0A0D",
    font: "inherit",
    fontSize: 15,
    fontWeight: 500,
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: 2,
  },
  avatar: { width: 36, height: 36, borderRadius: 999, objectFit: "cover", backgroundColor: "#3A383D" },
  large: { display: "grid", gap: 4, paddingInline: 16, paddingTop: 4 },
  h1: { margin: 0, fontSize: 44, fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 1.02 },
  sub: { margin: 0, fontSize: 20, fontWeight: 300 },
})
