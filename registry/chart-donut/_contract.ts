/** Every donut-chart variant takes these props. Two to six segments. */
export type DonutSegment = { label: string; value: number }

export type DonutChartProps = {
  title: string
  subtitle: string
  segments: DonutSegment[]
  /** Big figure in the middle, e.g. the total. */
  centerValue: string
  centerLabel: string
}

export const sample: DonutChartProps = {
  title: "Orders by channel",
  subtitle: "This month",
  segments: [
    { label: "Web store", value: 2140 },
    { label: "Wholesale", value: 960 },
    { label: "Marketplace", value: 610 },
    { label: "Retail", value: 290 },
  ],
  centerValue: "4,000",
  centerLabel: "orders",
}
