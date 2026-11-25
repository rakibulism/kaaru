"use client"

import * as stylex from "@stylexjs/stylex"

import type { LiveNowProps } from "../_contract"

const pulse = stylex.keyframes({ "0%, 100%": { opacity: 1 }, "50%": { opacity: 0.35 } })

/** A glass card of big light numbers with a pulsing orange dot, and floating amber dashes for the recent trend. */
export function LiveNow({ title, subtitle, items }: LiveNowProps) {
  const traced = items.find((i) => i.trend && i.trend.length > 1)
  const trend = traced?.trend ?? []
  const max = Math.max(1, ...trend)
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.text)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          <p {...stylex.props(styles.lede)}>{subtitle}</p>
        </div>
        <span aria-hidden {...stylex.props(styles.live)} />
      </header>
      <dl {...stylex.props(styles.stats)}>
        {items.map((it) => (
          <div key={it.id} {...stylex.props(styles.stat)}>
            <dt {...stylex.props(styles.label)}>{it.label}</dt>
            <dd {...stylex.props(styles.value, it.tone === "critical" && styles.hot)}>
              {it.value}
              {it.unit ? <span {...stylex.props(styles.of)}>{it.unit}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
      {traced ? (
        <div {...stylex.props(styles.trendWrap)}>
          <p {...stylex.props(styles.label)}>{traced.label}, recent</p>
          {/* Floating dashes on hairline guides. */}
          <div {...stylex.props(styles.dashes)} aria-hidden>
            {trend.map((v, i) => (
              <span key={i} {...stylex.props(styles.guide)}>
                <span {...stylex.props(styles.dash, i === trend.length - 1 && styles.dashNow, styles.at((v / max) * 100))} />
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 22,
    borderRadius: 20,
    backgroundColor: "#F2EEE7",
    backgroundImage:
      "radial-gradient(120% 60% at 0% 0%, rgba(255,255,255,.45) 0%, rgba(255,255,255,0) 60%), linear-gradient(140deg, rgba(255,255,255,.58) 0%, rgba(255,255,255,.38) 100%)",
    backdropFilter: "blur(22px) saturate(1.7)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.9)",
    color: "#1F201D",
    fontFamily: "inherit",
  },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 },
  text: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.005em" },
  lede: { margin: 0, fontSize: 13, color: "#585652" },
  live: {
    flexShrink: 0,
    width: 10,
    height: 10,
    marginTop: 8,
    borderRadius: 999,
    backgroundColor: "#FF6A13",
    animationName: { default: pulse, "@media (prefers-reduced-motion: reduce)": "none" },
    animationDuration: "1.6s",
    animationIterationCount: "infinite",
  },
  stats: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 12, margin: 0 },
  // Label on top, number pinned to the bottom, so the numbers share a baseline.
  stat: { display: "grid", gridTemplateRows: "1fr auto", alignItems: "start", gap: 6 },
  label: { margin: 0, fontSize: 12, color: "#585652" },
  value: { margin: 0, fontSize: 34, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.05, fontVariantNumeric: "tabular-nums" },
  hot: { color: "#CC4808" },
  of: { marginLeft: 6, fontSize: 14, fontWeight: 300, color: "#6E6B64", letterSpacing: 0 },
  trendWrap: { display: "flex", flexDirection: "column", gap: 10, flexGrow: 1, justifyContent: "flex-end" },
  dashes: { display: "flex", justifyContent: "space-between", height: 96, paddingInline: 8 },
  guide: { position: "relative", width: 1, height: "100%", backgroundColor: "rgba(31,32,29,.09)" },
  dash: { position: "absolute", left: -8, width: 17, height: 3, borderRadius: 2, backgroundColor: "#F6BF17", transform: "translateY(50%)" },
  dashNow: { backgroundColor: "#FF6A13" },
  at: (pct: number) => ({ bottom: `${pct * 0.86}%` }),
})
