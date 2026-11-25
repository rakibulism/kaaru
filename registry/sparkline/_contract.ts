/** Every sparkline variant takes these props. Sized by its container. */
export type SparklineProps = {
  values: number[]
  label: string
  /** Latest value, already formatted. */
  current: string
  upIsGood?: boolean
}

export const sample: SparklineProps = {
  values: [61, 64, 63, 67, 66, 69, 68, 72, 71, 74, 73, 77],
  label: "Avg. call length",
  current: "3m 14s",
  upIsGood: true,
}
