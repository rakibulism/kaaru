/** Every line-chart variant takes these props. One to three series. */
export type LineSeries = { id: string; label: string; values: number[] }

export type LineChartProps = {
  title: string
  subtitle: string
  labels: string[]
  series: LineSeries[]
  unit?: string
  /** A one-line takeaway shown with the chart. */
  insight?: string
}

export const sample: LineChartProps = {
  title: "Orders by hour",
  subtitle: "Today against the same day last week",
  labels: ["8a", "9a", "10a", "11a", "12p", "1p", "2p", "3p", "4p", "5p", "6p", "7p"],
  series: [
    { id: "today", label: "Today", values: [8, 14, 22, 31, 38, 34, 29, 33, 41, 46, 39, 27] },
    { id: "last", label: "Last Tuesday", values: [6, 11, 19, 24, 30, 31, 27, 26, 30, 35, 33, 22] },
  ],
  insight: "+18% orders since noon",
}
