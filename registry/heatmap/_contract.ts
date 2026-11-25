/** Every heatmap variant takes these props: values by day and hour. */
export type HeatmapProps = {
  title: string
  subtitle: string
  rows: string[]
  columns: string[]
  /** values[row][column] */
  values: number[][]
  unit?: string
}

const hours = ["8a", "9a", "10a", "11a", "12p", "1p", "2p", "3p", "4p", "5p", "6p"]
const shape = [0.3, 0.7, 0.95, 1, 0.8, 0.65, 0.85, 0.9, 0.75, 0.5, 0.25]
const days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
const dayScale = [0.9, 1, 0.95, 1.05, 0.8]

export const sample: HeatmapProps = {
  title: "Busy hours",
  subtitle: "Inbound calls by hour, last 4 weeks",
  rows: days,
  columns: hours,
  values: days.map((_, d) => shape.map((s, h) => Math.round(s * dayScale[d] * 140 + ((d * 7 + h * 3) % 11)))),
  unit: "calls",
}
