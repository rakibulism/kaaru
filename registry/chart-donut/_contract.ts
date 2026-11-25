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
  title: "Calls by outcome",
  subtitle: "This month",
  segments: [
    { label: "Answered", value: 31420 },
    { label: "Voicemail", value: 3180 },
    { label: "Missed", value: 1940 },
    { label: "Abandoned", value: 860 },
  ],
  centerValue: "37,400",
  centerLabel: "calls",
}
