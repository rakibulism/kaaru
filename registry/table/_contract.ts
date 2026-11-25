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
  title: "Recent calls",
  subtitle: "Updated a minute ago",
  columns: [
    { key: "caller", label: "Caller" },
    { key: "line", label: "Line" },
    { key: "time", label: "Time", kind: "muted" },
    { key: "status", label: "Status", kind: "status" },
    { key: "duration", label: "Duration", kind: "number" },
  ],
  rows: [
    { id: "1", caller: "+1 415 555 0198", line: "Sales", time: "10:42", status: "Answered", duration: "6:12" },
    { id: "2", caller: "Omar Siddiqui", line: "Support", time: "10:37", status: "In queue", duration: "1:48" },
    { id: "3", caller: "+44 20 7946 0321", line: "Main line", time: "10:21", status: "Answered", duration: "12:04" },
    { id: "4", caller: "Daniel Okafor", line: "Billing", time: "10:09", status: "Voicemail", duration: "0:42" },
    { id: "5", caller: "+1 646 555 0117", line: "Sales", time: "09:58", status: "Missed", duration: "0:00" },
    { id: "6", caller: "Ravi Menon", line: "Support", time: "09:44", status: "Answered", duration: "4:37" },
  ],
  statusTone: { Answered: "positive", "In queue": "neutral", Voicemail: "warning", Missed: "critical" },
}
