"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import type { CardProps } from "../_contract"

export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  return (
    <section {...stylex.props(styles.root)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.titles)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
            {action}
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.6} />
          </button>
        ) : null}
      </header>
      <div {...stylex.props(styles.body)}>{children}</div>
    </section>
  )
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 24,
    padding: 24,
    minWidth: 0,
    backgroundColor: "#17181b",
    borderRadius: 18,
    color: "#ececee",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 },
  titles: { display: "flex", flexDirection: "column", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 20, fontWeight: 300, letterSpacing: "-0.01em" },
  subtitle: { margin: 0, fontSize: 13, color: "#8d9098" },
  action: {
    flexShrink: 0,
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    height: 32,
    paddingInline: 12,
    borderWidth: 0,
    borderRadius: 10,
    backgroundColor: { default: "transparent", ":hover": "#1c1e24" },
    color: "#9db4ff",
    font: "inherit",
    fontSize: 13,
    cursor: "pointer",
    outlineColor: "#9db4ff",
  },
  body: { minWidth: 0 },
})
