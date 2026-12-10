import * as stylex from "@stylexjs/stylex"

import type { StepProgressProps } from "../_contract"

const PHONE = "@media (max-width: 767px)"

/**
 * Stages as words over a thin 3px line. Done stages are gray, the current one is set in weight, later
 * ones are faint; the line fills to the end of the current stage. A held step stops the line halfway
 * through its stage and swaps its name for what it is waiting on. Phones show only the current stage.
 */
export function StepProgress({ steps, current, held = false, heldLabel, caption }: StepProgressProps) {
  const n = Math.max(1, steps.length)
  const at = Math.min(Math.max(0, current), n - 1)
  const fill = held ? (at + 0.5) / n : (at + 1) / n
  const now = held && heldLabel ? heldLabel : steps[at]?.label
  const label = [caption, `Step ${at + 1} of ${steps.length}: ${steps[at]?.label ?? ""}`, held && heldLabel ? heldLabel : null]
    .filter(Boolean)
    .join(". ")

  return (
    <div role="img" aria-label={label} {...stylex.props(styles.root)}>
      {caption ? (
        <p aria-hidden {...stylex.props(styles.caption)}>
          {caption}
        </p>
      ) : null}
      <ol aria-hidden {...stylex.props(styles.labels)} style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {steps.map((s, i) => (
          <li
            key={s.id}
            {...stylex.props(
              styles.label,
              i < at && styles.done,
              i === at && styles.now,
              i > at && styles.next,
            )}
          >
            {i === at && held && heldLabel ? heldLabel : s.label}
          </li>
        ))}
      </ol>
      <span aria-hidden {...stylex.props(styles.phoneStep)}>
        {now}
        <span {...stylex.props(styles.phoneCount)}>
          {at + 1} of {steps.length}
        </span>
      </span>
      <span aria-hidden {...stylex.props(styles.track)}>
        <span {...stylex.props(styles.fill)} style={{ width: `${fill * 100}%` }} />
      </span>
    </div>
  )
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 5,
    width: "100%",
    minWidth: 0,
    color: "#2A3342",
    fontFamily: "inherit",
  },
  caption: { margin: 0, marginBottom: 3, fontSize: 12.5, fontWeight: 500, lineHeight: 1.4, color: "#5E6673", textWrap: "pretty" },
  labels: { display: { default: "grid", [PHONE]: "none" }, gap: 6, margin: 0, padding: 0, listStyle: "none" },
  label: { minWidth: 0, fontSize: 11.5, lineHeight: 1.25, overflowWrap: "anywhere" },
  done: { color: "#5E6673" },
  now: { color: "#2A3342", fontWeight: 500 },
  next: { color: "#6E7480" },
  phoneStep: {
    display: { default: "none", [PHONE]: "flex" },
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: 10,
    fontSize: 12.5,
    fontWeight: 500,
    lineHeight: 1.35,
    color: "#2A3342",
  },
  phoneCount: { flexShrink: 0, fontSize: 11.5, fontWeight: 400, color: "#6E7480", fontVariantNumeric: "tabular-nums" },
  track: { position: "relative", display: "block", height: 3, borderRadius: 999, backgroundColor: "#EFEFF1", overflow: "hidden" },
  fill: { position: "absolute", insetBlock: 0, insetInlineStart: 0, borderRadius: 999, backgroundColor: "#3284F6" },
})
