/** Every list variant takes these props. */
export type ListItem = {
  id: string
  title: string
  meta: string
  value?: string
  tone?: "positive" | "warning" | "critical" | "neutral"
}

export type ListProps = {
  title: string
  subtitle: string
  items: ListItem[]
  action?: string
  onAction?: () => void
}

export const sample: ListProps = {
  title: "Needs attention",
  subtitle: "5 items, oldest first",
  items: [
    { id: "1", title: "Invoice #2291 is 9 days overdue", meta: "Lantern Books · due Nov 16", value: "$318.75", tone: "critical" },
    { id: "2", title: "Low stock: Ethiopia Guji 1kg", meta: "14 bags left · 3 days of sales", value: "14", tone: "warning" },
    { id: "3", title: "Shipment HX-88 delayed at hub", meta: "Carrier update 08:12", tone: "warning" },
    { id: "4", title: "Refund request from Daniel Okafor", meta: "Order #10479 · opened 10:09", value: "$22.00", tone: "neutral" },
    { id: "5", title: "Payout to bank completed", meta: "Settled 07:30", value: "$9,840.00", tone: "positive" },
  ],
  action: "View all",
}
