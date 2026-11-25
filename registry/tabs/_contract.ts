/** Every tabs variant takes these props. Controlled. */
export type TabItem = { id: string; label: string; count?: number }

export type TabsProps = {
  items: TabItem[]
  value: string
  onChange: (id: string) => void
  /** Accessible name for the tab list. */
  label: string
}

export const sample = {
  label: "Order status",
  items: [
    { id: "all", label: "All", count: 214 },
    { id: "open", label: "Open", count: 38 },
    { id: "packing", label: "Packing", count: 21 },
    { id: "shipped", label: "Shipped", count: 149 },
    { id: "refunded", label: "Refunded", count: 6 },
  ] satisfies TabItem[],
  value: "open",
}
