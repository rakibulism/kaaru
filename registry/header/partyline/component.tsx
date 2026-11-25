"use client"

import * as stylex from "@stylexjs/stylex"

import type { HeaderProps } from "../_contract"

const MID = "@media (max-width: 1199px)"
const PHONE = "@media (max-width: 860px)"

/** A display-size thin title on near-black with a quiet eyebrow and lede; actions sit at its lower right. */
export function Header({ title, subtitle, breadcrumb, actions = [], onAction }: HeaderProps) {
  return (
    <header {...stylex.props(styles.head)}>
      <div {...stylex.props(styles.title)}>
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb" {...stylex.props(styles.eyebrow)}>
            {breadcrumb.join(" · ")}
          </nav>
        ) : null}
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
        {subtitle ? <p {...stylex.props(styles.lede)}>{subtitle}</p> : null}
      </div>
      {actions.length ? (
        <div {...stylex.props(styles.controls)}>
          {actions.map((a) => (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.btn, a.primary ? styles.primary : styles.light)}>
              {a.label}
            </button>
          ))}
        </div>
      ) : null}
    </header>
  )
}

const styles = stylex.create({
  head: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: { default: 24, [PHONE]: 18 },
    width: "100%",
    minHeight: { default: 240, [PHONE]: 0 },
    paddingTop: { default: 56, [PHONE]: 16 },
    paddingBottom: 24,
    paddingInline: { default: 32, [PHONE]: 16 },
    backgroundColor: "#0B0A0D",
    color: "#F5F4F2",
    fontFamily: "inherit",
  },
  title: { display: "grid", gap: { default: 10, [PHONE]: 6 }, minWidth: 0 },
  eyebrow: { fontSize: 14, color: "#A6A3AB", fontWeight: 300 },
  h1: {
    margin: 0,
    fontSize: { default: 64, [MID]: 52, [PHONE]: 44 },
    fontWeight: { default: 300, [PHONE]: 400 },
    letterSpacing: "-0.03em",
    lineHeight: 1.02,
    overflowWrap: "anywhere",
  },
  lede: { margin: 0, fontSize: 15, color: "#A6A3AB", fontWeight: 300 },
  controls: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    flexShrink: 0,
    height: 44,
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 14,
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#6ECC64",
    outlineOffset: 2,
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  primary: { backgroundColor: { default: "#6ECC64", ":hover": "#83D87A" }, color: "#0B0A0D" },
  light: { backgroundColor: { default: "#FFFFFF", ":hover": "#E4E2DF" }, color: "#111013" },
})
