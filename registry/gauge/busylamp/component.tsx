import * as stylex from "@stylexjs/stylex"

import type { GaugeProps } from "../_contract"

/** Dark band card: a half-ring gauge with a dotted outer scale, the score in light dot-matrix numerals at its foot. */
export function Gauge({ title, subtitle, value, max, display, unit, goodAbove, caption }: GaugeProps) {
  const share = Math.max(0, Math.min(1, max ? value / max : 0))
  const good = goodAbove === undefined || value >= goodAbove
  const mark = goodAbove !== undefined && max ? Math.max(0, Math.min(1, goodAbove / max)) : null
  const r = 70
  const len = Math.PI * r
  const sp = title.indexOf(" ")
  const at = (f: number, rad: number) => {
    const a = Math.PI - f * Math.PI
    return { x: Math.round((90 + Math.cos(a) * rad) * 100) / 100, y: Math.round((90 - Math.sin(a) * rad) * 100) / 100 }
  }
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.titles)}>
        <h2 {...stylex.props(styles.title)}>
          {sp < 0 ? title : title.slice(0, sp)}
          {sp < 0 ? null : <span {...stylex.props(styles.rest)}>{title.slice(sp)}</span>}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>
      <div {...stylex.props(styles.arcWrap)}>
        <svg viewBox="0 0 180 100" width="100%" height="100%" aria-hidden {...stylex.props(styles.arcSvg)}>
          <path d={`M20 90 A ${r} ${r} 0 0 1 160 90`} fill="none" stroke="currentColor" strokeOpacity={0.18} strokeWidth={12} strokeLinecap="round" />
          <path
            d={`M20 90 A ${r} ${r} 0 0 1 160 90`}
            fill="none"
            stroke={good ? "#E4F24A" : "#F5A524"}
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray={`${len * share} ${len}`}
          />
          {Array.from({ length: 31 }, (_, i) => {
            const p = at(i / 30, 86)
            const lit = i / 30 <= share
            return <circle key={i} cx={p.x} cy={p.y} r={lit ? 1.4 : 0.9} fill="currentColor" opacity={lit ? 0.85 : 0.25} />
          })}
          {mark !== null ? (
            <path d={`M${at(mark, 78).x} ${at(mark, 78).y} L${at(mark, 94).x} ${at(mark, 94).y}`} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
          ) : null}
        </svg>
        <div {...stylex.props(styles.center)}>
          <DotNumber text={display} pitch={4} />
          {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
        </div>
      </div>
      {caption ? (
        <p {...stylex.props(styles.caption)}>
          <span aria-hidden {...stylex.props(styles.swatch, good ? styles.lime : styles.warn)} />
          {caption}
        </p>
      ) : null}
    </section>
  )
}

const GLYPHS: Record<string, string[]> = {
  "0": [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
  "1": ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
  "2": [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
  "3": ["####.", "....#", "....#", ".###.", "....#", "....#", "####."],
  "4": ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
  "5": ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
  "6": ["..##.", ".#...", "#....", "####.", "#...#", "#...#", ".###."],
  "7": ["#####", "....#", "...#.", "..#..", ".#...", ".#...", ".#..."],
  "8": [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
  "9": [".###.", "#...#", "#...#", ".####", "....#", "...#.", ".##.."],
  ".": [".", ".", ".", ".", ".", ".", "#"],
  ",": ["..", "..", "..", "..", "..", ".#", "#."],
  ":": [".", ".", "#", ".", ".", "#", "."],
  "%": ["##..#", "##..#", "...#.", "..#..", ".#...", "#..##", "#..##"],
  $: ["..#..", ".####", "#.#..", ".###.", "..#.#", "####.", "..#.."],
  "-": ["...", "...", "...", "###", "...", "...", "..."],
  "+": [".....", "..#..", "..#..", "#####", "..#..", "..#..", "....."],
}

function DotNumber({ text, pitch }: { text: string; pitch: number }) {
  const r = pitch * 0.36
  let x = 0
  const dots: { cx: number; cy: number }[] = []
  for (const c of [...text]) {
    const g = GLYPHS[c]
    if (!g) continue
    g.forEach((row, y) => [...row].forEach((ch, i) => ch === "#" && dots.push({ cx: x + i * pitch + pitch / 2, cy: y * pitch + pitch / 2 })))
    x += (g[0].length + 1) * pitch
  }
  const width = Math.max(pitch, x - pitch)
  const height = pitch * 7
  return (
    <svg role="img" aria-label={text} width={width} height={height} viewBox={`0 0 ${width} ${height}`} {...stylex.props(styles.dots)}>
      {dots.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r={r} fill="currentColor" />
      ))}
    </svg>
  )
}

const styles = stylex.create({
  card: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    minWidth: 0,
    padding: 24,
    borderRadius: 28,
    backgroundColor: "#1C1D21",
    color: "#F4F4F5",
    fontFamily: "inherit",
  },
  titles: { display: "grid", gap: 4, minWidth: 0 },
  title: { margin: 0, fontSize: 20, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em", color: "#F4F4F5", textWrap: "balance" },
  rest: { color: "#A3A5AC", fontWeight: 500 },
  lede: { margin: 0, fontSize: 13, lineHeight: 1.4, color: "#A3A5AC" },
  arcWrap: { position: "relative", height: 140, color: "#F4F4F5" },
  arcSvg: { display: "block" },
  center: { position: "absolute", left: 0, right: 0, bottom: 4, display: "grid", justifyItems: "center", gap: 6 },
  dots: { display: "block", flexShrink: 0, overflow: "visible", color: "#F4F4F5" },
  unit: { fontSize: 12.5, color: "#A3A5AC" },
  caption: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    margin: 0,
    minHeight: 44,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#34353B",
    fontSize: 14,
  },
  swatch: { width: 10, height: 10, flexShrink: 0, borderRadius: "50%" },
  lime: { backgroundColor: "#E4F24A" },
  warn: { backgroundColor: "#F5A524" },
})
