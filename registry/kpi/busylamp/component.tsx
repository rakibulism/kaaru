import * as stylex from "@stylexjs/stylex"

import type { KpiProps } from "../_contract"

/** A lamp tile: citrus grain gradient, a white line drawing of the trend, and the figure in dot-matrix numerals. */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison, trend }: KpiProps) {
  const flat = Math.abs(delta) < 0.05
  const good = flat ? null : delta > 0 === upIsGood
  const text = `${value}${unit ?? ""}`
  return (
    <section {...stylex.props(styles.tile)}>
      <div aria-hidden {...stylex.props(styles.grain)} />
      <h2 {...stylex.props(styles.label)}>{label}</h2>
      <div aria-hidden {...stylex.props(styles.art)}>
        {trend && trend.length > 1 ? <TrendArt values={trend} /> : <Orbits />}
      </div>
      <div {...stylex.props(styles.bottom)}>
        <div {...stylex.props(styles.figure)}>
          <DotNumber text={text} pitch={5} />
          <span {...stylex.props(styles.delta, good === null ? styles.flat : good ? styles.good : styles.bad)}>
            <span {...stylex.props(styles.sr)}>{good === null ? "No change" : good ? "Better: " : "Worse: "}</span>
            {flat ? "±0%" : `${delta > 0 ? "+" : "−"}${Math.abs(delta).toFixed(1)}%`}
          </span>
        </div>
        <p {...stylex.props(styles.note)}>{comparison}</p>
      </div>
    </section>
  )
}

/* Dot-matrix numerals: each figure drawn as lamps on a 5×7 grid. Unknown characters are skipped. */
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

const q = (n: number) => Math.round(n * 100) / 100
const stroke = { fill: "none", stroke: "white", strokeWidth: 1.2, strokeLinecap: "round" as const, vectorEffect: "non-scaling-stroke" as const }

function TrendArt({ values }: { values: number[] }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const x = (i: number) => q(12 + (i / (values.length - 1)) * 96)
  const y = (v: number) => q(46 - ((v - min) / (max - min || 1)) * 36)
  const d = values.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v)}`).join(" ")
  const last = values.length - 1
  return (
    <svg viewBox="0 0 120 56" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
      <path d="M12 46 H108" {...stroke} strokeDasharray="1 4" opacity={0.7} />
      <path d={d} {...stroke} />
      {values.map((v, i) => (i % 3 === 0 || i === last ? <circle key={i} cx={x(i)} cy={y(v)} r={i === last ? 2.6 : 1.8} fill="white" /> : null))}
    </svg>
  )
}

function Orbits() {
  return (
    <svg viewBox="0 0 120 56" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
      {[10, 18, 26].map((r, i) => (
        <ellipse key={r} cx="60" cy="30" rx={r * 1.9} ry={r * 0.62} {...stroke} opacity={1 - i * 0.22} />
      ))}
      <circle cx="60" cy="30" r="3" fill="white" />
      <circle cx="96" cy="26" r="2.2" fill="white" />
      <circle cx="22" cy="36" r="1.6" fill="white" />
    </svg>
  )
}

const styles = stylex.create({
  tile: {
    position: "relative",
    isolation: "isolate",
    overflow: "hidden",
    boxSizing: "border-box",
    display: "grid",
    gridTemplateRows: "auto 1fr auto",
    gap: 6,
    minWidth: 0,
    minHeight: 212,
    paddingBlock: 18,
    paddingInline: 20,
    borderRadius: 28,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.35)",
    backgroundImage:
      "radial-gradient(120% 90% at 10% 0%, #9FA750 0%, transparent 60%), radial-gradient(90% 90% at 100% 100%, #ECE190 0%, transparent 70%), linear-gradient(160deg, #B9B048 0%, #CAAF35 55%, #E6D57E 100%)",
    color: "#111214",
    fontFamily: "inherit",
  },
  grain: {
    position: "absolute",
    inset: 0,
    zIndex: -1,
    opacity: 0.12,
    mixBlendMode: "overlay",
    pointerEvents: "none",
    backgroundImage:
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")",
  },
  label: { margin: 0, fontSize: 16, fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.01em", maxWidth: "12ch" },
  art: { height: 56, opacity: 0.95, alignSelf: "center" },
  bottom: { display: "grid", gap: 8 },
  figure: { display: "flex", alignItems: "flex-end", gap: 10, flexWrap: "wrap" },
  dots: { display: "block", flexShrink: 0, overflow: "visible", color: "#111214" },
  delta: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    height: 22,
    paddingInline: 8,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 700,
    color: "#111214",
    whiteSpace: "nowrap",
  },
  good: { backgroundColor: "#2CD74B" },
  bad: { backgroundColor: "#FA9687" },
  flat: { backgroundColor: "rgba(255,255,255,.5)" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
  note: { margin: 0, fontSize: 12.5, fontWeight: 500, lineHeight: 1.3, color: "#111214" },
})
