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
  searchPlaceholder: "Search orders",
  filters: [
    {
      id: "status",
      label: "Status",
      options: [
        { value: "any", label: "Any status" },
        { value: "paid", label: "Paid" },
        { value: "packing", label: "Packing" },
        { value: "refunded", label: "Refunded" },
      ],
    },
    {
      id: "channel",
      label: "Channel",
      options: [
        { value: "any", label: "All channels" },
        { value: "web", label: "Web store" },
        { value: "wholesale", label: "Wholesale" },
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
  values: { query: "", status: "any", channel: "any", range: "7d" } as FilterValues,
  resultCount: 1284,
}
