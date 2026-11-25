"use client"

import * as stylex from "@stylexjs/stylex"

import type { HeaderProps } from "../_contract"

/** Thin, oversized two-tone title (the subtitle as a second, softer line) with outline pills and a light primary pill. */
export function Header({ title, subtitle, actions = [], onAction }: HeaderProps) {
  const rest = actions.filter((a) => !a.primary)
  const primary = actions.filter((a) => a.primary)
  return (
    <header {...stylex.props(styles.root)}>
      <h1 {...stylex.props(styles.h1)}>
        <span>{title}</span>
        {subtitle ? <span {...stylex.props(styles.quiet)}>{subtitle}</span> : null}
      </h1>
      {actions.length ? (
        <div {...stylex.props(styles.controls)}>
          {rest.map((a) => (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.pill)}>
              {a.label}
            </button>
          ))}
          {primary.map((a) => (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.primary)}>
              {a.label}
            </button>
          ))}
        </div>
      ) : null}
    </header>
  )
}

const PHONE = "@media (max-width: 860px)"

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    alignItems: { default: "flex-end", [PHONE]: "stretch" },
    flexDirection: { default: "row", [PHONE]: "column" },
    justifyContent: "space-between",
    gap: { default: 24, [PHONE]: 18 },
    flexWrap: "wrap",
    color: "#F4F4F6",
    fontFamily: "inherit",
  },
  h1: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    margin: 0,
    fontSize: { default: 46, [PHONE]: 34 },
    fontWeight: 300,
    letterSpacing: "-0.035em",
    lineHeight: 1.04,
  },
  quiet: {
    color: "#D6D6DC",
    fontSize: { default: 46, [PHONE]: 22 },
    letterSpacing: { default: "-0.035em", [PHONE]: "-0.02em" },
    marginTop: { default: 0, [PHONE]: 6 },
  },
  controls: { display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" },
  pill: {
    height: { default: 40, [PHONE]: 44 },
    paddingInline: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#33333A",
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#18181B" },
    color: "#F4F4F6",
    font: "inherit",
    fontSize: 14,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#DDF247",
    outlineOffset: 2,
    transitionProperty: "background-color",
    transitionDuration: "160ms",
  },
  primary: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 48,
    paddingInline: 22,
    borderWidth: 0,
    borderRadius: 999,
    backgroundColor: { default: "#F4F4F6", ":hover": "#D6D6DC" },
    color: "#141416",
    font: "inherit",
    fontSize: 15,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#DDF247",
    outlineOffset: 2,
    transform: { default: null, ":active": "scale(.97)" },
  },
})
