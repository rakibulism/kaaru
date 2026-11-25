"use client"

import * as stylex from "@stylexjs/stylex"

import type { HeaderProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * A pill chip with a live pink dot and the context line, over a huge thin title.
 * The primary action is the one black pill; the rest are hairline capsules.
 */
export function Header({ title, subtitle, breadcrumb, actions = [], onAction }: HeaderProps) {
  return (
    <div {...stylex.props(styles.wrap)}>
      <div {...stylex.props(styles.text)}>
        {subtitle || breadcrumb?.length ? (
          <p {...stylex.props(styles.meta)}>
            {subtitle ? (
              <span {...stylex.props(styles.chip)}>
                <span aria-hidden {...stylex.props(styles.dot)} />
                {subtitle}
              </span>
            ) : null}
            {breadcrumb?.length ? <span>{breadcrumb.join(" · ")}</span> : null}
          </p>
        ) : null}
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
      </div>
      {actions.length ? (
        <div {...stylex.props(styles.actions)}>
          {actions.map((a) => (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.button, a.primary ? styles.solid : styles.outline)}>
              {a.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

const pulse = stylex.keyframes({ "0%": { opacity: 1 }, "50%": { opacity: 0.35 }, "100%": { opacity: 1 } })

const styles = stylex.create({
  wrap: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 20,
    flexWrap: "wrap",
    minWidth: 0,
    color: "#141316",
    fontFamily: "inherit",
  },
  text: { display: "grid", gap: { default: 10, [PHONE]: 6 }, minWidth: 0 },
  meta: { margin: 0, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", fontSize: 14, color: "#66626C" },
  chip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    minHeight: 26,
    paddingInline: 11,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.7)",
    color: "#141316",
    fontSize: 12,
    fontVariantNumeric: "tabular-nums",
  },
  dot: {
    width: 7,
    height: 7,
    flexShrink: 0,
    borderRadius: 999,
    backgroundColor: "#F24C92",
    animationName: pulse,
    animationDuration: "1.8s",
    animationIterationCount: "infinite",
  },
  h1: {
    margin: 0,
    fontSize: { default: 68, "@media (max-width: 1100px)": 56, [PHONE]: 44 },
    fontWeight: 300,
    letterSpacing: "-0.035em",
    lineHeight: 1,
    overflowWrap: "anywhere",
  },
  actions: { display: "flex", gap: 8, flexWrap: "wrap", width: { default: "auto", [PHONE]: "100%" } },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexGrow: { default: 0, [PHONE]: 1 },
    height: { default: 44, [PHONE]: 48 },
    paddingInline: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 999,
    font: "inherit",
    fontSize: { default: 15, [PHONE]: 16 },
    fontWeight: 400,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#D42E74",
    outlineOffset: 3,
    transitionProperty: "background-color, transform",
    transitionDuration: "140ms",
    transform: { default: null, ":active": "scale(.97)" },
  },
  solid: { backgroundColor: { default: "#141316", ":hover": "#2E2C33" }, color: "#FFFFFF" },
  outline: { borderColor: "#D6D2DA", backgroundColor: { default: "transparent", ":hover": "rgba(20,19,22,.05)" }, color: "#141316" },
})
