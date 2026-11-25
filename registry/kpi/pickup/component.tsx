import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, ArrowUp01Icon } from "@hugeicons/core-free-icons"

import type { KpiProps } from "../_contract"

const PHONE = "@media (max-width: 599px)"

/** A tile on a soft blurred sunset wash under a light frost: ink label, big light figure, the change in a glass chip. */
export function Kpi({ label, value, unit, delta, upIsGood = true, comparison }: KpiProps) {
  const down = delta < 0
  const flat = Math.abs(delta) < 0.05
  const good = flat ? null : !down === upIsGood
  return (
    <section {...stylex.props(styles.tile)}>
      <h2 {...stylex.props(styles.label)}>{label}</h2>
      <p {...stylex.props(styles.value)}>
        {value}
        {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
      </p>
      <p {...stylex.props(styles.delta)}>
        <span {...stylex.props(styles.trend)}>
          <span {...stylex.props(styles.arrow, good === true && styles.good, good === false && styles.bad)}>
            <HugeiconsIcon icon={down ? ArrowDown01Icon : ArrowUp01Icon} size={14} strokeWidth={2} aria-hidden />
          </span>
          {down ? "−" : "+"}
          {Math.abs(delta).toFixed(1)}%{good !== null ? <span {...stylex.props(styles.sr)}>{good ? ", better" : ", worse"}</span> : null}
        </span>
        <span>{comparison}</span>
      </p>
    </section>
  )
}

const styles = stylex.create({
  tile: {
    boxSizing: "border-box",
    width: "100%",
    display: "grid",
    gap: 10,
    alignContent: "start",
    minWidth: 0,
    padding: { default: 20, [PHONE]: 16 },
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,.45)",
    backgroundColor: "#F8F4EC",
    // A frost over a blurred warm wash, strongest where the label sits so text stays legible.
    backgroundImage: [
      "linear-gradient(180deg, rgba(255,255,255,.38) 0%, rgba(255,255,255,.1) 45%, rgba(255,255,255,.24) 100%)",
      "radial-gradient(90% 100% at 15% 95%, rgba(255,122,40,.75) 0%, rgba(255,122,40,0) 70%)",
      "radial-gradient(80% 90% at 90% 10%, rgba(246,191,23,.65) 0%, rgba(246,191,23,0) 70%)",
      "linear-gradient(160deg, #FBEBD6 0%, #F6CFA6 100%)",
    ].join(", "),
    color: "#1F201D",
    fontFamily: "inherit",
  },
  label: { margin: 0, fontSize: { default: 15, [PHONE]: 14 }, fontWeight: 400 },
  value: {
    margin: 0,
    fontSize: { default: 40, [PHONE]: 32 },
    fontWeight: 300,
    letterSpacing: "-0.03em",
    lineHeight: 1.05,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  },
  unit: { fontSize: "0.55em", fontWeight: 300, letterSpacing: 0, marginInline: "0.06em" },
  delta: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", margin: 0, fontSize: 12 },
  // The change sits in a small glass chip so it reads on any part of the wash.
  trend: {
    display: "inline-flex",
    alignItems: "center",
    gap: 2,
    height: 22,
    paddingInline: 7,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,.62)",
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
  },
  arrow: { display: "inline-flex", color: "#1F201D" },
  good: { color: "#CC4808" },
  bad: { color: "#0E2440" },
  sr: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
