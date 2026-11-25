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
  subtitle: "Tuesday, November 25 · 214 orders so far today",
  breadcrumb: ["Halden", "Overview"],
  actions: [
    { id: "export", label: "Export" },
    { id: "new", label: "New order", primary: true },
  ],
  searchPlaceholder: "Search orders, customers…",
  user: { name: "Faisal Rahman", avatar: "/avatars/faisal.svg" },
}
