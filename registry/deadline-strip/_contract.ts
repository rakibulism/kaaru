/** Every deadline-strip variant takes these props: items placed by time left, from overdue to later. */
export type DeadlineItem = {
  id: string
  label: string
  detail: string
  /** Minutes until it is due. Negative means overdue. */
  minutesLeft: number
  priority?: "high" | "normal"
}

export type DeadlineStripProps = {
  title: string
  subtitle: string
  items: DeadlineItem[]
  /** Items due within this many minutes count as due soon. */
  soonWithinMin: number
  /** How far ahead the strip reaches, in minutes. */
  horizonMin: number
  labels: { overdue: string; soon: string; later: string; now: string }
  onSelect?: (id: string) => void
}

export const sample: DeadlineStripProps = {
  title: "Callbacks due",
  subtitle: "Promised callbacks by time left",
  items: [
    { id: "1", label: "+1 415 555 0198", detail: "Billing dispute · promised by 4:00 pm", minutesLeft: -18, priority: "high" },
    { id: "2", label: "Lantern Books", detail: "Port-in question", minutesLeft: -4 },
    { id: "3", label: "Daniel Okafor", detail: "Voicemail follow-up", minutesLeft: 9, priority: "high" },
    { id: "4", label: "+44 20 7946 0321", detail: "Missed call, 2 tries", minutesLeft: 22 },
    { id: "5", label: "Bluebird Market", detail: "New number setup", minutesLeft: 47 },
    { id: "6", label: "Ravi Menon", detail: "Desk phone offline", minutesLeft: 95 },
    { id: "7", label: "Northfield Café", detail: "Hours change", minutesLeft: 160 },
  ],
  soonWithinMin: 30,
  horizonMin: 180,
  labels: { overdue: "Overdue", soon: "Due soon", later: "Later", now: "Now" },
}
