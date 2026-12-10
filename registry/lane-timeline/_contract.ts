/** Every lane-timeline variant takes these props: a few lanes on one time axis, with joins and grace periods. */
export type Lane = {
  id: string
  label: string
  detail?: string
  status: "on" | "late" | "missed" | "done"
  /** When the lane was expected to start, in minutes from the range start. */
  start: number
  /** When it actually joined, if it did. */
  joinedAt?: number
  /** When it left, if it has. */
  leftAt?: number
  /** Until when a late join is still fine. */
  graceUntil?: number
}

export type LaneTimelineProps = {
  title: string
  subtitle: string
  /** The time axis, in minutes. */
  range: { from: number; to: number }
  ticks: { at: number; label: string }[]
  /** Where "now" is on the axis. */
  now?: number
  lanes: Lane[]
  statusLabels: { on: string; late: string; missed: string; done: string }
}

export const sample: LaneTimelineProps = {
  title: "Escalation bridge",
  subtitle: "Who joined the 2:00 pm incident call, and when",
  range: { from: 0, to: 60 },
  ticks: [
    { at: 0, label: "2:00" },
    { at: 15, label: "2:15" },
    { at: 30, label: "2:30" },
    { at: 45, label: "2:45" },
    { at: 60, label: "3:00" },
  ],
  now: 38,
  lanes: [
    { id: "host", label: "Faisal Rahman", detail: "Host", status: "on", start: 0, joinedAt: 0 },
    { id: "carrier", label: "Carrier NOC", detail: "Upstream carrier", status: "late", start: 0, joinedAt: 12, graceUntil: 10 },
    { id: "eng", label: "Omar Siddiqui", detail: "On-call engineer", status: "done", start: 5, joinedAt: 6, leftAt: 31, graceUntil: 15 },
    { id: "lead", label: "Ravi Menon", detail: "Team lead", status: "missed", start: 15, graceUntil: 25 },
  ],
  statusLabels: { on: "On the call", late: "Joined late", missed: "Not joined", done: "Left" },
}
