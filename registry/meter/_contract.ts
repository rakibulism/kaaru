/** Every meter variant takes these props: one value against a limit, as a bar. */
export type MeterProps = {
  label: string
  value: number
  max: number
  /** Formatted reading, e.g. "8,420 of 12,000 min". */
  reading: string
  caption?: string
  /** Positions (in value units) of tick marks such as alert thresholds. */
  marks?: number[]
}

export const sample: MeterProps = {
  label: "Included minutes",
  value: 8420,
  max: 12000,
  reading: "8,420 of 12,000 min",
  caption: "Resets in 6 days",
  marks: [9600],
}
