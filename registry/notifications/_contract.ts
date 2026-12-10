/** Every notifications variant takes these props: a panel of updates, grouped by when. */
export type NotificationItem = {
  id: string
  text: string
  /** What it is about, e.g. a number, an order or a queue. */
  subject?: string
  time: string
  unread?: boolean
  person?: { name: string; avatar: string }
}

export type NotificationsProps = {
  title: string
  groups: { label: string; items: NotificationItem[] }[]
  markAllLabel?: string
  emptyLabel: string
  onOpen?: (id: string) => void
  onMarkAllRead?: () => void
}

export const sample: NotificationsProps = {
  title: "Notifications",
  markAllLabel: "Mark all read",
  emptyLabel: "You're all caught up.",
  groups: [
    {
      label: "Today",
      items: [
        { id: "1", text: "Sales queue missed 1 in 5 calls since 4 pm", subject: "Sales queue", time: "4:12 pm", unread: true },
        { id: "2", text: "assigned you the port-in for 12 numbers", subject: "PO-2291", time: "2:40 pm", unread: true, person: { name: "Ravi Menon", avatar: "/avatars/arjun.svg" } },
        { id: "3", text: "Balance dropped below $200, so auto top-up added $500", subject: "Billing", time: "11:05 am" },
      ],
    },
    {
      label: "Yesterday",
      items: [
        { id: "4", text: "replied on the overflow rule change", subject: "Call routing", time: "6:18 pm", person: { name: "Omar Siddiqui", avatar: "/avatars/ahmad.svg" } },
        { id: "5", text: "November invoice is ready", subject: "Invoice INV-1128", time: "9:00 am" },
      ],
    },
  ],
}
