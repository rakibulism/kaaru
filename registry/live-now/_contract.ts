/** Every live-now variant takes these props: a strip of numbers that are changing right now. */
export type LiveItem = {
  id: string
  label: string
  value: string
  unit?: string
  tone?: "positive" | "warning" | "critical" | "neutral"
  /** Recent values, oldest first, for a tiny trace. */
  trend?: number[]
  /** The value against a limit, for variants that draw a bar or ring, e.g. 142 of 200 channels. */
  limit?: { value: number; max: number }
}

export type LiveNowProps = {
  title: string
  subtitle: string
  items: LiveItem[]
}

export const sample: LiveNowProps = {
  title: "Live now",
  subtitle: "Updated every 5 seconds",
  items: [
    { id: "active", label: "Active calls", value: "142", tone: "positive", trend: [118, 124, 131, 129, 136, 140, 142], limit: { value: 142, max: 200 } },
    { id: "queue", label: "In queue", value: "9", tone: "warning", trend: [4, 6, 5, 8, 7, 10, 9] },
    { id: "wait", label: "Longest wait", value: "2:41", unit: "min", tone: "critical" },
    { id: "agents", label: "Agents available", value: "18", unit: "of 31", tone: "neutral", limit: { value: 18, max: 31 } },
  ],
}
