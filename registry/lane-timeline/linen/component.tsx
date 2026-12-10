import * as stylex from "@stylexjs/stylex"

import type { Lane, LaneTimelineProps } from "../_contract"

/**
 * Who joined when, lane by lane on one time axis. The dashed white band is each lane's grace period, the
 * ink tick is when it was expected, the blue bar is time present with a ringed dot at the join and a
 * hollow dot where it left. Time owed past the grace period wears the same fine hatching as overdue work.
 * "Now" is a soft blue playhead through every lane, with a knob on the first. Positions use inset-inline-start, so
 * time runs right to left in right-to-left layouts.
 */
export function LaneTimeline({ title, subtitle, range, ticks, now, lanes, statusLabels }: LaneTimelineProps) {
  const span = range.to - range.from || 1
  const clamp = (m: number) => Math.max(range.from, Math.min(range.to, m))
  const at = (m: number) => ((clamp(m) - range.from) / span) * 100
  const pos = (m: number) => `${at(m).toFixed(2)}%`
  const width = (a: number, b: number) => `${Math.max(0, at(b) - at(a)).toFixed(2)}%`
  const end = now ?? range.to
  const tickAt = (m: number) => ticks.reduce((best, t) => (Math.abs(t.at - m) < Math.abs(best.at - m) ? t : best), ticks[0] ?? { at: m, label: "" })
  const firstTick = ticks[0]?.at
  const lastTick = ticks[ticks.length - 1]?.at

  const describe = (l: Lane) => {
    const parts = [l.label, statusLabels[l.status]]
    if (l.joinedAt !== undefined) parts.push(`joined near ${tickAt(l.joinedAt).label}`)
    if (l.leftAt !== undefined) parts.push(`left near ${tickAt(l.leftAt).label}`)
    return parts.join(", ")
  }

  return (
    <section {...stylex.props(s.card)}>
      <header {...stylex.props(s.head)}>
        <h2 {...stylex.props(s.title)}>{title}</h2>
        <p {...stylex.props(s.subtitle)}>{subtitle}</p>
      </header>
      <div {...stylex.props(s.body)}>
        <div {...stylex.props(s.chart)}>
          <ul aria-label={title} {...stylex.props(s.lanes)}>
            {lanes.map((l, li) => {
              const joined = l.joinedAt !== undefined
              const stop = l.leftAt ?? end
              const graceEnd = l.graceUntil ?? l.start
              // Owed time: from the end of grace to the join, or to now when the lane has not joined.
              const owedTo = joined ? l.joinedAt! : l.status === "missed" ? end : graceEnd
              const owed = l.graceUntil !== undefined && owedTo > graceEnd
              return (
                <li key={l.id} aria-label={describe(l)} {...stylex.props(s.lane)}>
                  <div {...stylex.props(s.laneHead)}>
                    <span {...stylex.props(s.who)}>
                      <span {...stylex.props(s.name)}>{l.label}</span>
                      {l.detail ? <span {...stylex.props(s.detail)}>{l.detail}</span> : null}
                    </span>
                    <span {...stylex.props(s.status, l.status === "missed" && s.statusStrong)}>{statusLabels[l.status]}</span>
                  </div>
                  <div aria-hidden {...stylex.props(s.track)}>
                    {l.graceUntil !== undefined ? (
                      <span {...stylex.props(s.grace)} style={{ insetInlineStart: pos(l.start), width: width(l.start, l.graceUntil) }} />
                    ) : null}
                    {owed ? <span {...stylex.props(s.owed)} style={{ insetInlineStart: pos(graceEnd), width: width(graceEnd, owedTo) }} /> : null}
                    {joined ? (
                      <>
                        <span
                          {...stylex.props(s.bar, l.status === "done" && s.barDone)}
                          style={{ insetInlineStart: pos(l.joinedAt!), width: width(l.joinedAt!, stop) }}
                        />
                        <span {...stylex.props(s.dot, l.status === "done" && s.dotDone)} style={{ insetInlineStart: pos(l.joinedAt!) }} />
                        {l.leftAt !== undefined ? <span {...stylex.props(s.leave)} style={{ insetInlineStart: pos(l.leftAt) }} /> : null}
                      </>
                    ) : null}
                    <span {...stylex.props(s.start)} style={{ insetInlineStart: pos(l.start) }} />
                    {now !== undefined ? (
                      <span {...stylex.props(s.nowLine)} style={{ insetInlineStart: pos(now) }}>
                        {li === 0 ? <span {...stylex.props(s.knob)} /> : null}
                      </span>
                    ) : null}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <div aria-hidden {...stylex.props(s.axis)}>
          {ticks.map((t) => (
            <span
              key={t.at}
              {...stylex.props(s.tick, t.at === firstTick && s.tickFirst, t.at === lastTick && s.tickLast)}
              style={{ insetInlineStart: pos(t.at) }}
            >
              {t.label}
            </span>
          ))}
        </div>

        <ul aria-hidden {...stylex.props(s.legend)}>
          <li {...stylex.props(s.key)}>
            <span {...stylex.props(s.swatch, s.swatchOn)} />
            {statusLabels.on}
          </li>
          <li {...stylex.props(s.key)}>
            <span {...stylex.props(s.swatch, s.swatchDone)} />
            {statusLabels.done}
          </li>
          <li {...stylex.props(s.key)}>
            <span {...stylex.props(s.swatch, s.swatchOwed)} />
            {statusLabels.late} · {statusLabels.missed}
          </li>
        </ul>
      </div>
    </section>
  )
}

const s = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    boxSizing: "border-box",
    minWidth: 0,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(42,51,66,0.075)",
    backgroundColor: "#FFFFFF",
    color: "#2A3342",
    fontFamily: "inherit",
  },
  head: { display: "flex", flexDirection: "column", gap: 2, paddingTop: 18, paddingInline: 20 },
  title: { margin: 0, fontSize: 16, fontWeight: 500, color: "#2A3342", letterSpacing: "-0.01em", lineHeight: 1.3 },
  subtitle: { margin: 0, fontSize: 12.5, color: "#6E7480", lineHeight: 1.4 },
  body: { display: "flex", flexDirection: "column", gap: 8, padding: 20, paddingTop: 22 },
  chart: { position: "relative" },
  lanes: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 14 },
  lane: { display: "flex", flexDirection: "column", gap: 9, minWidth: 0 },
  laneHead: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 10, fontSize: 12.5, minWidth: 0 },
  who: { display: "flex", alignItems: "baseline", gap: 6, minWidth: 0, overflow: "hidden" },
  name: { fontSize: 13, fontWeight: 500, color: "#2A3342", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", flexShrink: 0, maxWidth: "100%" },
  detail: { fontSize: 12, color: "#6E7480", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 },
  status: { fontSize: 12, color: "#5E6673", whiteSpace: "nowrap", flexShrink: 0 },
  statusStrong: { color: "#2A3342", fontWeight: 600 },
  track: { position: "relative", height: 18, backgroundColor: "#EFEFF1", borderRadius: 8 },
  grace: {
    position: "absolute",
    insetBlock: 0,
    boxSizing: "border-box",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "rgba(42,51,66,0.11)",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
  },
  // Time owed past the grace period: the faint hatched blue wash overdue work wears.
  owed: {
    position: "absolute",
    insetBlock: 0,
    borderRadius: 8,
    backgroundColor: "rgba(29,81,141,0.06)",
    backgroundImage: "repeating-linear-gradient(135deg, rgba(29,81,141,0.14) 0 1px, transparent 1px 6px)",
  },
  bar: { position: "absolute", top: 5, height: 8, borderRadius: 999, backgroundColor: "#3284F6" },
  barDone: { backgroundColor: "#B7D3FC" },
  dot: {
    position: "absolute",
    top: 3,
    width: 12,
    height: 12,
    marginInlineStart: -6,
    boxSizing: "border-box",
    borderRadius: 999,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    backgroundColor: "#3284F6",
  },
  dotDone: { backgroundColor: "#B7D3FC" },
  leave: {
    position: "absolute",
    top: 4,
    width: 10,
    height: 10,
    marginInlineStart: -5,
    boxSizing: "border-box",
    borderRadius: 999,
    borderWidth: 1.5,
    borderStyle: "solid",
    borderColor: "#3284F6",
    backgroundColor: "#FFFFFF",
  },
  start: {
    position: "absolute",
    top: -3,
    bottom: -3,
    width: 0,
    borderInlineStartWidth: 1.5,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: "#2A3342",
  },
  // Now is a playhead across every lane: a soft blue line with a still knob on top.
  nowLine: {
    position: "absolute",
    top: -4,
    bottom: -4,
    width: 2,
    marginInlineStart: -1,
    borderRadius: 2,
    backgroundColor: "rgba(29,81,141,0.45)",
    pointerEvents: "none",
  },
  knob: {
    position: "absolute",
    top: -7,
    insetInlineStart: -5,
    width: 8,
    height: 8,
    borderRadius: "50%",
    backgroundColor: "#1D518D",
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
    boxSizing: "content-box",
  },
  axis: { position: "relative", height: 14 },
  tick: {
    position: "absolute",
    top: 0,
    transform: "translateX(-50%)",
    fontSize: 11,
    lineHeight: "14px",
    color: "#6E7480",
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  // The end labels hang inward so they never leave the card.
  tickFirst: { transform: "none" },
  tickLast: { transform: "translateX(-100%)" },
  legend: { listStyle: "none", margin: 0, padding: 0, paddingTop: 6, display: "flex", flexWrap: "wrap", columnGap: 14, rowGap: 6, fontSize: 12, color: "#5E6673" },
  key: { display: "inline-flex", alignItems: "center", gap: 6 },
  swatch: { display: "block", flexShrink: 0, width: 14, height: 8, borderRadius: 999, boxSizing: "border-box" },
  swatchOn: { backgroundColor: "#3284F6" },
  swatchDone: { backgroundColor: "#B7D3FC" },
  swatchOwed: {
    height: 10,
    borderRadius: 3,
    backgroundColor: "rgba(29,81,141,0.06)",
    backgroundImage: "repeating-linear-gradient(135deg, rgba(29,81,141,0.22) 0 1px, transparent 1px 4px)",
  },
})
