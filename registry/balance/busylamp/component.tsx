"use client"

import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { CreditCardIcon } from "@hugeicons/core-free-icons"

import type { BalanceProps } from "../_contract"

/** Dark band card: the balance in light dot-matrix numerals, a tick meter that turns amber past 75%, lime and dark pill actions. */
export function Balance({ title, subtitle, balance, runway, autoTopUp, usage, primaryAction, secondaryAction, onPrimaryAction, onSecondaryAction }: BalanceProps) {
  const sp = title.indexOf(" ")
  const used = usage && usage.max ? usage.value / usage.max : 0
  return (
    <section {...stylex.props(styles.card)}>
      <header {...stylex.props(styles.titles)}>
        <h2 {...stylex.props(styles.title)}>
          {sp < 0 ? title : title.slice(0, sp)}
          {sp < 0 ? null : <span {...stylex.props(styles.rest)}>{title.slice(sp)}</span>}
        </h2>
        <p {...stylex.props(styles.lede)}>{subtitle}</p>
      </header>

      <DotNumber text={balance} pitch={5} />

      <p {...stylex.props(styles.projection)}>
        <span aria-hidden {...stylex.props(styles.lamp)} />
        {runway}
      </p>

      {usage ? (
        <div {...stylex.props(styles.meter)}>
          <div {...stylex.props(styles.meterHead)}>
            <span>{usage.label}</span>
            <span {...stylex.props(styles.muted)}>{usage.caption}</span>
          </div>
          <TickBar value={used} count={40} warnFrom={0.75} height={30} />
        </div>
      ) : null}

      {autoTopUp ? (
        <ul {...stylex.props(styles.rows)}>
          <li {...stylex.props(styles.row)}>
            <span aria-hidden {...stylex.props(styles.swatch, autoTopUp.enabled ? styles.swatchLime : styles.swatchDim)} />
            <span {...stylex.props(styles.rowLabel)}>Auto top-up</span>
            <span {...stylex.props(styles.rowValue)}>
              {autoTopUp.enabled ? `${autoTopUp.amount} below ${autoTopUp.threshold}` : "Off"}
            </span>
          </li>
        </ul>
      ) : null}

      {primaryAction || secondaryAction ? (
        <div {...stylex.props(styles.btns)}>
          {primaryAction ? (
            <button type="button" onClick={onPrimaryAction} {...stylex.props(styles.btn, styles.lime)}>
              <HugeiconsIcon icon={CreditCardIcon} size={16} strokeWidth={1.6} aria-hidden />
              {primaryAction}
            </button>
          ) : null}
          {secondaryAction ? (
            <button type="button" onClick={onSecondaryAction} {...stylex.props(styles.btn, styles.band)}>
              {secondaryAction}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

function TickBar({ value, count, warnFrom, height }: { value: number; count: number; warnFrom: number; height: number }) {
  const lit = Math.round(Math.max(0, Math.min(1, value)) * count)
  return (
    <span aria-hidden {...stylex.props(styles.ticks, styles.tickH(height))}>
      {Array.from({ length: count }, (_, i) => {
        const on = i < lit
        const warn = on && (i + 1) / count > warnFrom
        return <span key={i} {...stylex.props(styles.tick, on && styles.tickOn, warn && styles.tickWarn)} />
      })}
    </span>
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
  dots: { display: "block", maxWidth: "100%", height: "auto", overflow: "visible", color: "#F4F4F5" },
  projection: { display: "flex", alignItems: "center", gap: 8, margin: 0, fontSize: 13.5, lineHeight: 1.4 },
  lamp: { width: 8, height: 8, flexShrink: 0, borderRadius: "50%", backgroundColor: "#F5A524" },
  meter: { display: "grid", gap: 8 },
  meterHead: { display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", fontSize: 13, fontWeight: 600 },
  muted: { color: "#A3A5AC", fontWeight: 400 },
  ticks: { display: "flex", alignItems: "flex-end", gap: 3, width: "100%" },
  tickH: (px: number) => ({ height: px }),
  tick: { flexGrow: 1, flexBasis: 0, minWidth: 2, height: "72%", borderRadius: 2, backgroundColor: "#34353B" },
  tickOn: { backgroundColor: "#E4F24A" },
  tickWarn: { backgroundColor: "#F5A524" },
  rows: { display: "grid", margin: 0, padding: 0, listStyle: "none" },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    minHeight: 44,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "#34353B",
    fontSize: 14,
  },
  swatch: { width: 10, height: 10, flexShrink: 0, borderRadius: "50%" },
  swatchLime: { backgroundColor: "#E4F24A" },
  swatchDim: { backgroundColor: "#A3A5AC" },
  rowLabel: { flexGrow: 1, minWidth: 0 },
  rowValue: { fontWeight: 700, textAlign: "right" },
  btns: { display: "flex", gap: 8, flexWrap: "wrap" },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 32,
    paddingInline: 14,
    borderWidth: 0,
    borderRadius: 999,
    font: "inherit",
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineColor: "#E4F24A",
    outlineOffset: 2,
    transitionProperty: "background-color, transform",
    transitionDuration: "160ms",
    transform: { default: null, ":active": "scale(0.97)" },
  },
  lime: { backgroundColor: { default: "#E4F24A", ":hover": "#C9D83A" }, color: "#111214" },
  band: { backgroundColor: { default: "#2A2B30", ":hover": "#34353B" }, color: "#F4F4F5" },
})
