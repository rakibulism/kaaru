/** Every filter-bar variant takes these props. Controlled. */
export type FilterOption = { value: string; label: string }
export type Filter = { id: string; label: string; options: FilterOption[] }

export type FilterValues = { query: string } & Record<string, string>

export type FilterBarProps = {
  searchPlaceholder: string
  filters: Filter[]
  values: FilterValues
  onChange: (values: FilterValues) => void
  resultCount?: number
}

export const sample = {
  searchPlaceholder: "Search calls",
  filters: [
    {
      id: "status",
      label: "Status",
      options: [
        { value: "any", label: "Any status" },
        { value: "answered", label: "Answered" },
        { value: "missed", label: "Missed" },
        { value: "voicemail", label: "Voicemail" },
      ],
    },
    {
      id: "line",
      label: "Line",
      options: [
        { value: "any", label: "All lines" },
        { value: "sales", label: "Sales" },
        { value: "support", label: "Support" },
      ],
    },
    {
      id: "range",
      label: "Date",
      options: [
        { value: "today", label: "Today" },
        { value: "7d", label: "Last 7 days" },
        { value: "30d", label: "Last 30 days" },
      ],
    },
  ] satisfies Filter[],
  values: { query: "", status: "any", line: "any", range: "7d" } as FilterValues,
  resultCount: 12840,
}
