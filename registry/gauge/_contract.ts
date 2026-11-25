/** Every gauge variant takes these props: one score on a dial. */
export type GaugeProps = {
  title: string
  subtitle: string
  value: number
  max: number
  /** Formatted value for the center, e.g. "4.2". */
  display: string
  unit?: string
  /** Where "good" starts, in value units. */
  goodAbove?: number
  caption?: string
}

export const sample: GaugeProps = {
  title: "Call quality",
  subtitle: "Average MOS, last 24 hours",
  value: 4.2,
  max: 5,
  display: "4.2",
  unit: "MOS",
  goodAbove: 4,
  caption: "97% of calls rated good or better",
}
