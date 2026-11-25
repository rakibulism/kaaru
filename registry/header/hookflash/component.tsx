"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon, ArrowDown01Icon } from "@hugeicons/core-free-icons"

import type { HeaderProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"

/**
 * A huge, thin, tight title; under it the workspace from the breadcrumb as a white pill with a
 * flame chevron, and the subtitle in muted text. Secondary actions are tinted chips; the primary
 * action is a burnt-black pill that carries its icon at the end in a round white chip.
 */
export function Header({ title, subtitle, breadcrumb, actions = [], onAction }: HeaderProps) {
  const context = breadcrumb && breadcrumb.length > 1 ? breadcrumb.slice(0, -1) : []
  const secondary = actions.filter((a) => !a.primary)
  const primary = actions.filter((a) => a.primary)
  return (
    <header {...stylex.props(styles.wrap)}>
      <div {...stylex.props(styles.titleBlock)}>
        <h1 {...stylex.props(styles.h1)}>{title}</h1>
        {context.length || subtitle ? (
          <div {...stylex.props(styles.meta)}>
            {context.length ? (
              <nav aria-label="Breadcrumb" {...stylex.props(styles.crumbs)}>
                <span {...stylex.props(styles.jump)}>
                  <span {...stylex.props(styles.accName)}>{context.join(" / ")}</span>
                  <span aria-hidden {...stylex.props(styles.chev)}>
                    <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={1.6} />
                  </span>
                </span>
              </nav>
            ) : null}
            {subtitle ? <p {...stylex.props(styles.subtitle)}>{subtitle}</p> : null}
          </div>
        ) : null}
      </div>
      {actions.length ? (
        <div {...stylex.props(styles.actions)}>
          {secondary.map((a) => (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.btn, styles.chip)}>
              {a.label}
            </button>
          ))}
          {primary.map((a, i) => (
            <button key={a.id} type="button" onClick={() => onAction?.(a.id)} {...stylex.props(styles.btn, styles.solid, i === 0 && styles.push)}>
              {a.label}
              <span aria-hidden {...stylex.props(styles.btnChip)}>
                <HugeiconsIcon icon={Add01Icon} size={16} strokeWidth={1.6} />
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </header>
  )
}

const styles = stylex.create({
  wrap: { display: "flex", flexDirection: "column", gap: { default: 22, [PHONE]: 16 }, minWidth: 0, color: "#1E1214", fontFamily: "inherit" },
  titleBlock: { display: "grid", gap: { default: 14, [PHONE]: 10 }, minWidth: 0 },
  h1: {
    margin: 0,
    fontSize: { default: "clamp(52px, 5.6vw, 84px)", [PHONE]: 44 },
    fontWeight: { default: 250, [PHONE]: 300 },
    letterSpacing: { default: "-0.04em", [PHONE]: "-0.03em" },
    lineHeight: 0.95,
    overflowWrap: "anywhere",
  },
  meta: { display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", minWidth: 0 },
  crumbs: { display: "flex", minWidth: 0, maxWidth: "100%" },
  jump: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    maxWidth: "100%",
    height: { default: 44, [PHONE]: 48 },
    paddingLeft: 18,
    paddingRight: 5,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    fontSize: 14,
  },
  accName: { fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  chev: { display: "inline-grid", placeItems: "center", width: 34, height: 34, marginLeft: 4, borderRadius: 999, backgroundColor: "#FF7A3D", color: "#1E1214", flexShrink: 0 },
  subtitle: { margin: 0, fontSize: 14, color: "#5E4A4C", minWidth: 0 },
  actions: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", maxWidth: "100%", minWidth: 0 },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    flexShrink: 0,
    height: { default: 42, [PHONE]: 46 },
    paddingInline: 18,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: { default: 14, [PHONE]: 15 },
    fontWeight: 500,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(.97)" },
    outlineColor: "#1E1214",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  /* The date-range chips: tinted coral pills. */
  chip: { backgroundColor: { default: "rgba(200,80,40,.16)", ":hover": "rgba(200,80,40,.24)" }, color: "#1E1214", fontWeight: 400 },
  solid: { paddingRight: 5, backgroundColor: { default: "#1F1315", ":hover": "#3A2326" }, color: "#FFFFFF" },
  push: { marginLeft: { default: "auto", [PHONE]: 0 } },
  btnChip: { display: "inline-grid", placeItems: "center", width: 32, height: 32, borderRadius: 999, backgroundColor: "#FFFFFF", color: "#1F1315" },
})
