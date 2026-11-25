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
  label: "Revenue",
  value: "48,210",
  unit: "USD",
  delta: 8.4,
  upIsGood: true,
  comparison: "vs last Tuesday",
  trend: [31, 34, 33, 38, 36, 41, 39, 44, 43, 48],
}
