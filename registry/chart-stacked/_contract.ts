/** Every stacked-chart variant takes these props: bars split into two or three parts. */
export type StackedSeries = { id: string; label: string; values: number[] }

export type StackedChartProps = {
  title: string
  subtitle: string
  labels: string[]
  series: StackedSeries[]
  unit?: string
  total?: string
}

export const sample: StackedChartProps = {
  title: "Calls this week",
  subtitle: "Inbound and outbound, by day",
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  series: [
    { id: "inbound", label: "Inbound", values: [1240, 1385, 1302, 1468, 1520, 612, 398] },
    { id: "outbound", label: "Outbound", values: [684, 742, 701, 810, 866, 214, 120] },
  ],
  total: "13,062 calls",
}
