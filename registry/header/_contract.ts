/** Every page-header variant takes these props. */
export type HeaderAction = { id: string; label: string; primary?: boolean }

export type HeaderProps = {
  title: string
  subtitle?: string
  breadcrumb?: string[]
  actions?: HeaderAction[]
  searchPlaceholder?: string
  user?: { name: string; avatar: string }
  onAction?: (id: string) => void
}

export const sample: HeaderProps = {
  title: "Overview",
  subtitle: "Tuesday, November 25 · 1,914 calls so far today",
  breadcrumb: ["Halden Voice", "Overview"],
  actions: [
    { id: "export", label: "Export" },
    { id: "number", label: "Buy a number", primary: true },
  ],
  searchPlaceholder: "Search numbers, users, calls…",
  user: { name: "Faisal Rahman", avatar: "/avatars/faisal.svg" },
}
