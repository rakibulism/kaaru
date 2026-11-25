/** Every sparkline variant takes these props. Sized by its container. */
export type SparklineProps = {
  values: number[]
  label: string
  /** Latest value, already formatted. */
  current: string
  upIsGood?: boolean
}

export const sample: SparklineProps = {
  values: [12, 14, 13, 17, 16, 19, 18, 22, 21, 24, 23, 27],
  label: "Avg. order value",
  current: "$27.40",
  upIsGood: true,
}
