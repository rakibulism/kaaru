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
  title: "Calls by hour",
  subtitle: "Today against the same day last week",
  labels: ["8a", "9a", "10a", "11a", "12p", "1p", "2p", "3p", "4p", "5p", "6p", "7p"],
  series: [
    { id: "today", label: "Today", values: [64, 118, 176, 214, 198, 172, 186, 205, 231, 194, 122, 58] },
    { id: "last", label: "Last Tuesday", values: [58, 104, 160, 188, 184, 166, 170, 181, 196, 176, 114, 52] },
  ],
  insight: "+14% calls since noon",
}
