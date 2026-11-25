/** Every KPI tile variant takes these props. */
export type KpiProps = {
  label: string
  value: string
  unit?: string
  /** Change vs the comparison period, in percent. Positive is up. */
  delta: number
  /** Whether "up" is good for this metric (false for refunds, wait times…). */
  upIsGood?: boolean
  comparison: string
  /** Optional trend points, oldest first. */
  trend?: number[]
}

export const sample: KpiProps = {
  label: "Answer rate",
  value: "94.2",
  unit: "%",
  delta: 2.1,
  upIsGood: true,
  comparison: "vs last Tuesday",
  trend: [88, 89.5, 90.1, 89.4, 91.2, 92, 91.6, 93.1, 93.4, 94.2],
}
