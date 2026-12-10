/** Every waterfall variant takes these props: a start, the steps up and down, and the end. */
export type WaterfallStep = {
  label: string
  /** For a total, the level; for a step, the change (negative goes down). */
  value: number
  total?: boolean
}

export type WaterfallProps = {
  title: string
  subtitle: string
  steps: WaterfallStep[]
  unit?: string
}

export const sample: WaterfallProps = {
  title: "Margin, plan to actual",
  subtitle: "November, in thousands of USD",
  steps: [
    { label: "Plan", value: 120, total: true },
    { label: "Price", value: 14 },
    { label: "Volume", value: -9 },
    { label: "Route costs", value: -6 },
    { label: "FX", value: 3 },
    { label: "Actual", value: 122, total: true },
  ],
  unit: "k",
}
