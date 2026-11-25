import * as stylex from "@stylexjs/stylex"

import type { LiveNowProps } from "../_contract"

/** A row of charcoal pills led by an orange "live" pill. Critical readings turn orange. */
export function LiveNow({ title, subtitle, items }: LiveNowProps) {
  return (
    <section aria-label={title} {...stylex.props(styles.root)}>
      <h2 {...stylex.props(styles.live)}>
        <span aria-hidden {...stylex.props(styles.dot)} />
        {title}
      </h2>
      <dl {...stylex.props(styles.strip)}>
        {items.map((it) => (
          <div key={it.id} {...stylex.props(styles.item)}>
            <dt {...stylex.props(styles.dt)}>{it.label}</dt>
            <dd {...stylex.props(styles.dd)}>
              <strong {...stylex.props(styles.num, it.tone === "critical" && styles.hot)}>{it.value}</strong>
              {it.unit ? <span {...stylex.props(styles.of)}>{it.unit}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
      <p {...stylex.props(styles.sub)}>{subtitle}</p>
    </section>
  )
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
    padding: 16,
    backgroundColor: "#161616",
    color: "#E6E6E6",
    fontFamily: "inherit",
  },
  live: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 44,
    margin: 0,
    paddingInline: 16,
    borderRadius: 999,
    backgroundColor: "#FF5401",
    color: "#161616",
    fontSize: 13,
    fontWeight: 500,
  },
  dot: { width: 8, height: 8, borderRadius: 999, backgroundColor: "#161616" },
  strip: { display: "contents", margin: 0 },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    height: 44,
    paddingInline: 18,
    borderRadius: 999,
    backgroundColor: "#2D2D2D",
    whiteSpace: "nowrap",
  },
  dt: { fontSize: 13, color: "#9A9A9A" },
  dd: { display: "flex", alignItems: "center", gap: 6, margin: 0 },
  num: { fontSize: 15, fontWeight: 500, color: "#E6E6E6", fontVariantNumeric: "tabular-nums" },
  hot: { color: "#FF5401" },
  of: { fontSize: 13, color: "#9A9A9A" },
  sub: { margin: 0, paddingInline: 8, fontSize: 12, color: "#9A9A9A" },
})
