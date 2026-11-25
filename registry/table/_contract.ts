/** Every table variant takes these props. */
export type TableColumn = {
  key: string
  label: string
  kind?: "text" | "number" | "status" | "muted"
}

export type TableStatus = "positive" | "warning" | "critical" | "neutral"

export type TableRow = Record<string, string | number> & { id: string }

export type TableProps = {
  title: string
  subtitle: string
  columns: TableColumn[]
  rows: TableRow[]
  /** Maps a status cell's text to its tone. */
  statusTone?: Record<string, TableStatus>
}

export const sample: TableProps = {
  title: "Latest orders",
  subtitle: "Updated a minute ago",
  columns: [
    { key: "order", label: "Order" },
    { key: "customer", label: "Customer" },
    { key: "placed", label: "Placed", kind: "muted" },
    { key: "status", label: "Status", kind: "status" },
    { key: "total", label: "Total", kind: "number" },
  ],
  rows: [
    { id: "1", order: "#10482", customer: "Northfield Café", placed: "10:42", status: "Paid", total: "$412.00" },
    { id: "2", order: "#10481", customer: "Omar Siddiqui", placed: "10:37", status: "Packing", total: "$38.50" },
    { id: "3", order: "#10480", customer: "Bluebird Market", placed: "10:21", status: "Paid", total: "$1,206.40" },
    { id: "4", order: "#10479", customer: "Daniel Okafor", placed: "10:09", status: "Refunded", total: "$22.00" },
    { id: "5", order: "#10478", customer: "Lantern Books", placed: "09:58", status: "Overdue", total: "$318.75" },
    { id: "6", order: "#10477", customer: "Ravi Menon", placed: "09:44", status: "Paid", total: "$64.20" },
  ],
  statusTone: { Paid: "positive", Packing: "neutral", Refunded: "warning", Overdue: "critical" },
}
