/** Every list variant takes these props. */
export type ListItem = {
  id: string
  title: string
  meta: string
  value?: string
  tone?: "positive" | "warning" | "critical" | "neutral"
  /** A short button label for this row, e.g. "Call back" or "Fix". */
  action?: string
}

export type ListProps = {
  title: string
  subtitle: string
  items: ListItem[]
  action?: string
  onAction?: () => void
  /** Called with the item id when a row's own action is pressed. */
  onItemAction?: (id: string) => void
}

export const sample: ListProps = {
  title: "Needs attention",
  subtitle: "5 items, most urgent first",
  items: [
    { id: "1", title: "Sales queue is missing 1 in 5 calls", meta: "Since 4:10 pm · overflow goes to voicemail", value: "21%", tone: "critical", action: "Add agent" },
    { id: "2", title: "Balance covers about 3 days", meta: "Auto top-up is off", value: "$184.20", tone: "warning", action: "Top up" },
    { id: "3", title: "2 desk phones offline at Dhaka office", meta: "Last seen 08:12", tone: "warning" },
    { id: "4", title: "Port-in for 12 numbers needs a signature", meta: "Order PO-2291 · opened yesterday", value: "12", tone: "neutral", action: "Sign" },
    { id: "5", title: "November invoice paid", meta: "Settled 07:30", value: "$4,218.40", tone: "positive" },
  ],
  action: "View all",
}
