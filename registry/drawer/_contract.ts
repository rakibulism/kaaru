/** Every drawer variant takes these props: a side panel (desktop) or sheet (phone) with details. */
export type DrawerRow = { id: string; label: string; value: string; tone?: "positive" | "warning" | "critical" | "neutral" }

export type DrawerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  subtitle: string
  /** A short paragraph that leads the panel. */
  lede?: string
  rows: DrawerRow[]
  primaryAction?: string
  secondaryAction?: string
  onPrimaryAction?: () => void
  onSecondaryAction?: () => void
  /**
   * "modal" (default) opens over the page with the native <dialog> top layer.
   * "inline" renders the panel in place, for previews and docs.
   */
  presentation?: "modal" | "inline"
}

export const sample: Omit<DrawerProps, "open" | "onOpenChange"> = {
  title: "Main line",
  subtitle: "+1 415 555 0142 · Sales queue",
  lede: "Answer rate dropped after 4 pm. Two agents are on break and the overflow rule sends calls to voicemail.",
  rows: [
    { id: "answered", label: "Answered today", value: "184", tone: "positive" },
    { id: "missed", label: "Missed", value: "23", tone: "critical" },
    { id: "wait", label: "Average wait", value: "1m 42s", tone: "warning" },
    { id: "agents", label: "Agents on shift", value: "6 of 8", tone: "neutral" },
  ],
  primaryAction: "Add overflow agent",
  secondaryAction: "Open routing",
}
