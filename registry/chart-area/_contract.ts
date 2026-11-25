/** Every area-chart variant takes these props. One or two series. */
export type AreaSeries = { id: string; label: string; values: number[] }

export type AreaChartProps = {
  title: string
  subtitle: string
  labels: string[]
  series: AreaSeries[]
  unit?: string
  total?: string
}

export const sample: AreaChartProps = {
  title: "Minutes used",
  subtitle: "Last 12 weeks, in thousands",
  labels: ["W37", "W38", "W39", "W40", "W41", "W42", "W43", "W44", "W45", "W46", "W47", "W48"],
  series: [
    { id: "inbound", label: "Inbound", values: [182, 190, 176, 205, 214, 228, 219, 241, 236, 258, 266, 281] },
    { id: "outbound", label: "Outbound", values: [96, 92, 101, 99, 108, 104, 112, 118, 115, 121, 119, 127] },
  ],
  unit: "k",
  total: "3.98M min",
}
