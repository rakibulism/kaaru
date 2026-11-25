import * as stylex from "@stylexjs/stylex"

import type { TableProps, TableStatus } from "../_contract"

/** The dark band with a notch on its top edge: a quiet table with hairline rows and dot statuses. */
export function Table({ title, subtitle, columns, rows, statusTone = {} }: TableProps) {
  return (
    <section {...stylex.props(styles.band)}>
      <span aria-hidden {...stylex.props(styles.notch)}>
        <span {...stylex.props(styles.notchBar)} />
      </span>
      <h2 {...stylex.props(styles.h)}>
        <span>{title}</span>
        <span {...stylex.props(styles.quiet)}>{subtitle}</span>
      </h2>
      <div {...stylex.props(styles.wrap)}>
        <table {...stylex.props(styles.table)}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" {...stylex.props(styles.th, c.kind === "number" && styles.num)}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} {...stylex.props(styles.tr)}>
                {columns.map((c, ci) => {
                  const v = r[c.key]
                  const content = c.kind === "status" ? <Status text={String(v)} tone={statusTone[String(v)] ?? "neutral"} /> : v
                  const cls = stylex.props(styles.td, c.kind === "number" && styles.num, c.kind === "muted" && styles.muted, ci === 0 && styles.first)
                  return ci === 0 ? (
                    <th key={c.key} scope="row" {...cls}>
                      {content}
                    </th>
                  ) : (
                    <td key={c.key} {...cls}>
                      {content}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function Status({ text, tone }: { text: string; tone: TableStatus }) {
  return (
    <span {...stylex.props(styles.status)}>
      <span aria-hidden {...stylex.props(styles.dot, styles[tone])} />
      {text}
    </span>
  )
}

const PHONE = "@media (max-width: 860px)"

const styles = stylex.create({
  band: {
    position: "relative",
    boxSizing: "border-box",
    display: "grid",
    gap: 16,
    minWidth: 0,
    marginTop: 14,
    paddingTop: { default: 40, [PHONE]: 32 },
    paddingInline: { default: 28, [PHONE]: 16 },
    paddingBottom: { default: 32, [PHONE]: 24 },
    borderRadius: { default: "40px 40px 28px 28px", [PHONE]: "32px 32px 20px 20px" },
    backgroundColor: "#1B1B1F",
    color: "#F4F4F6",
    fontFamily: "inherit",
  },
  notch: {
    position: "absolute",
    top: -14,
    left: "50%",
    transform: "translateX(-50%)",
    display: "grid",
    placeItems: "center",
    width: 120,
    height: 28,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: "#1B1B1F",
  },
  notchBar: { width: 28, height: 3, borderRadius: 3, backgroundColor: "#A9A9B2" },
  h: { display: "flex", flexDirection: "column", margin: 0, fontSize: { default: 22, [PHONE]: 20 }, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.12 },
  quiet: { color: "#A9A9B2" },
  wrap: { overflowX: "auto", minWidth: 0 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14 },
  th: {
    textAlign: "left",
    fontWeight: 400,
    fontSize: 12,
    color: "#A9A9B2",
    paddingBlock: 10,
    paddingRight: 12,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#35353C",
    whiteSpace: "nowrap",
  },
  tr: { backgroundColor: { default: "transparent", ":hover": "#26262B" }, transitionProperty: "background-color", transitionDuration: "160ms" },
  td: {
    height: 44,
    paddingBlock: 8,
    paddingRight: 12,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#35353C",
    whiteSpace: "nowrap",
    textAlign: "left",
  },
  first: { fontWeight: 400, color: "#F4F4F6" },
  num: { textAlign: "right", fontVariantNumeric: "tabular-nums" },
  muted: { color: "#A9A9B2" },
  status: { display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" },
  dot: { width: 8, height: 8, flexShrink: 0, borderRadius: 999 },
  positive: { backgroundColor: "#48D07A" },
  warning: { backgroundColor: "#F3BD57" },
  critical: { backgroundColor: "#FF6FB1" },
  neutral: { backgroundColor: "#DDF247" },
})
