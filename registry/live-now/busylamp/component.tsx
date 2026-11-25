import * as stylex from "@stylexjs/stylex"

import type { LiveItem, LiveNowProps } from "../_contract"

type Tone = NonNullable<LiveItem["tone"]>

/** The lamp strip: a frosted pill of status lamps, each lit green, amber, rose or off, with its reading. */
export function LiveNow({ title, subtitle, items }: LiveNowProps) {
  return (
    <section aria-label={title} {...stylex.props(styles.strip)}>
      <h2 {...stylex.props(styles.head)}>
        <span {...stylex.props(styles.kicker)}>{title}</span>
        <span {...stylex.props(styles.live)}>
          <span aria-hidden {...stylex.props(styles.lamp, styles.small, styles.positive)} />
          {subtitle}
        </span>
      </h2>
      <ul {...stylex.props(styles.lamps)}>
        {items.map((it) => (
          <li key={it.id} {...stylex.props(styles.item)}>
            <span aria-hidden {...stylex.props(styles.lamp, styles[(it.tone ?? "neutral") as Tone])} />
            <span {...stylex.props(styles.text)}>
              <span {...stylex.props(styles.label)}>{it.label}</span>
              <span {...stylex.props(styles.value)}>
                <span {...stylex.props(styles.figure)}>{it.value}</span>
                {it.unit ? ` ${it.unit}` : ""}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

const PHONE = "@media (max-width: 640px)"

const styles = stylex.create({
  strip: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    flexDirection: { default: "row", [PHONE]: "column" },
    alignItems: { default: "center", [PHONE]: "stretch" },
    gap: 6,
    minWidth: 0,
    padding: 6,
    paddingLeft: { default: 22, [PHONE]: 6 },
    borderRadius: { default: 999, [PHONE]: 28 },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    backgroundColor: "rgba(250,250,250,.72)",
    backdropFilter: "blur(14px)",
    color: "#111214",
    fontFamily: "inherit",
  },
  head: {
    display: "grid",
    gap: 2,
    flexShrink: 0,
    margin: 0,
    paddingRight: 14,
    paddingLeft: { default: 0, [PHONE]: 14 },
    paddingTop: { default: 0, [PHONE]: 8 },
    borderRightWidth: { default: 1, [PHONE]: 0 },
    borderRightStyle: "solid",
    borderRightColor: "#DCDDE0",
    fontWeight: 400,
  },
  kicker: {
    fontFamily: '"Geist Mono", ui-monospace, Menlo, monospace',
    fontSize: 11,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#5D5F66",
  },
  live: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700 },
  lamps: {
    display: "flex",
    gap: 2,
    flexGrow: 1,
    minWidth: 0,
    margin: 0,
    padding: 0,
    listStyle: "none",
    overflowX: "auto",
    scrollbarWidth: "none",
    overscrollBehaviorX: "contain",
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    flexGrow: 1,
    flexShrink: 0,
    minHeight: 52,
    boxSizing: "border-box",
    paddingBlock: 8,
    paddingInline: 14,
    borderRadius: 999,
    backgroundColor: { default: "transparent", ":hover": "#FAFAFA" },
    transitionProperty: "background-color",
    transitionDuration: "160ms",
  },
  lamp: { display: "inline-block", flexShrink: 0, width: 10, height: 10, borderRadius: "50%" },
  small: { width: 7, height: 7 },
  positive: { backgroundColor: "#2CD74B" },
  warning: { backgroundColor: "#F5A524" },
  critical: { backgroundColor: "#FA9687" },
  neutral: { boxSizing: "border-box", backgroundColor: "transparent", borderWidth: 2, borderStyle: "solid", borderColor: "#B9BBC1" },
  text: { display: "grid", lineHeight: 1.2 },
  label: { fontSize: 13.5, fontWeight: 700, whiteSpace: "nowrap" },
  value: { fontSize: 12, color: "#5D5F66", whiteSpace: "nowrap" },
  figure: { fontVariantNumeric: "tabular-nums" },
})
