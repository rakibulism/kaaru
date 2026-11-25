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
  title: "Orders by weekday",
  subtitle: "Average over the last eight weeks",
  data: [
    { label: "Mon", value: 182 },
    { label: "Tue", value: 214 },
    { label: "Wed", value: 196 },
    { label: "Thu", value: 241 },
    { label: "Fri", value: 268 },
    { label: "Sat", value: 151 },
    { label: "Sun", value: 97 },
  ],
  highlight: "Fri",
}
