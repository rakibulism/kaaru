import * as stylex from "@stylexjs/stylex"

import type { CardProps } from "../_contract"

/**
 * A white card on one soft hairline with 16px corners and roomy padding: a 16px title over a faint
 * subtitle, and the corner action as an underlined text button rather than a box.
 */
export function Card({ title, subtitle, action, onAction, children }: CardProps) {
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.subtitle)}>{subtitle}</p>
        </div>
        {action ? (
          <button type="button" onClick={onAction} {...stylex.props(styles.action)}>
            {action}
          </button>
        ) : null}
      </header>
      <div {...stylex.props(styles.body)}>{children}</div>
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42, 51, 66, 0.075)",
    borderRadius: 16,
    color: "#2A3342",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12, paddingTop: 18, paddingInline: 20 },
  text: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0, flexGrow: 1, flexBasis: 0 },
  title: { margin: 0, fontSize: { default: 16, "@media (max-width: 767px)": 16.5 }, fontWeight: 500, letterSpacing: "-0.005em", lineHeight: 1.3 },
  subtitle: { margin: 0, fontSize: 12.5, lineHeight: 1.4, color: "#6E7480" },
  action: {
    flexShrink: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: { default: "#2A3342", ":hover": "#5E6673" },
    font: "inherit",
    fontSize: 13,
    fontWeight: 500,
    lineHeight: 1.6,
    textDecoration: "underline",
    textUnderlineOffset: 3,
    textDecorationColor: "rgba(42, 51, 66, 0.11)",
    whiteSpace: "nowrap",
    cursor: "pointer",
    borderRadius: 4,
    outlineColor: "#3284F6",
    outlineOffset: 2,
    outlineWidth: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
  },
  body: { display: "flex", flexDirection: "column", flexGrow: 1, minWidth: 0, paddingTop: 14, paddingBottom: 20, paddingInline: 20 },
})
