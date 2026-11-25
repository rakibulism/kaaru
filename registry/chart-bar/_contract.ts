/** Every bar-chart variant takes these props. */
export type BarDatum = { label: string; value: number }

export type BarChartProps = {
  title: string
  subtitle: string
  data: BarDatum[]
  unit?: string
  /** Label of the bar the story is about; it gets the accent. */
  highlight?: string
}

export const sample: BarChartProps = {
  title: "Calls by weekday",
  subtitle: "Average over the last eight weeks",
  data: [
    { label: "Mon", value: 1824 },
    { label: "Tue", value: 2014 },
    { label: "Wed", value: 1966 },
    { label: "Thu", value: 2241 },
    { label: "Fri", value: 2386 },
    { label: "Sat", value: 826 },
    { label: "Sun", value: 518 },
  ],
  highlight: "Fri",
}
