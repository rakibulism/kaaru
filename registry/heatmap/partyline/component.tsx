import * as stylex from "@stylexjs/stylex"

import type { HeatmapProps } from "../_contract"

const PHONE = "@media (max-width: 860px)"
const LEVELS = 5
/** One-hue purple ramp on the white card. */
const RAMP = ["#F3EEFB", "#DCCBF6", "#B996EC", "#8E5CD8", "#5A2D91"]

/** The page's one white card: rounded purple cells by weekday and hour, the peak named in the subtitle's place. */
export function Heatmap({ title, subtitle, rows, columns, values, unit }: HeatmapProps) {
  const max = Math.max(1, ...values.flat())
  const fmt = (v: number) => `${v.toLocaleString("en-US")}${unit ? ` ${unit}` : ""}`
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.scroll)}>
        <table {...stylex.props(styles.table)} aria-label={title}>
          <thead>
            <tr>
              <td />
              {columns.map((c) => (
                <th key={c} scope="col" {...stylex.props(styles.hour)}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={r}>
                <th scope="row" {...stylex.props(styles.day)}>
                  {r}
                </th>
                {columns.map((c, ci) => {
                  const v = values[ri]?.[ci] ?? 0
                  const lvl = Math.min(LEVELS - 1, Math.floor((v / max) * LEVELS))
                  return (
                    <td key={c} {...stylex.props(styles.cellWrap)}>
                      <span title={`${r} ${c}: ${fmt(v)}`} {...stylex.props(styles.cell, styles.level(RAMP[lvl]))}>
                        <span {...stylex.props(styles.sr)}>{fmt(v)}</span>
                      </span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div aria-hidden {...stylex.props(styles.scale)}>
        Fewer
        {RAMP.map((c) => (
          <span key={c} {...stylex.props(styles.key, styles.level(c))} />
        ))}
        More
      </div>
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    minWidth: 0,
    padding: { default: 24, "@media (max-width: 640px)": 18 },
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    color: "#111013",
    fontFamily: "inherit",
  },
  head: { display: "grid", gap: 4 },
  title: { margin: 0, fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em" },
  lede: { margin: 0, fontSize: 13, color: "#66636B" },
  scroll: { position: "relative", overflowX: "auto" },
  table: {
    width: "100%",
    minWidth: { default: 420, [PHONE]: 0 },
    tableLayout: { default: "auto", [PHONE]: "fixed" },
    borderCollapse: "separate",
    borderSpacing: { default: 4, [PHONE]: 2 },
  },
  hour: { fontSize: { default: 11, [PHONE]: 9 }, fontWeight: 400, color: "#66636B", textAlign: "center" },
  day: { paddingRight: { default: 6, [PHONE]: 2 }, fontSize: { default: 12, [PHONE]: 11 }, fontWeight: 400, color: "#66636B", textAlign: "left", width: { default: 36, [PHONE]: 30 } },
  cellWrap: { padding: 0 },
  cell: { display: "block", height: { default: 26, [PHONE]: 22 }, borderRadius: { default: 7, [PHONE]: 5 } },
  key: { display: "block", width: 16, height: 16, borderRadius: 5 },
  level: (c: string) => ({ backgroundColor: c }),
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" },
  scale: { display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end", fontSize: 12, color: "#66636B" },
})
