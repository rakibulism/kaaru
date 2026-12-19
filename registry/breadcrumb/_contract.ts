/** One level of the trail. The last item is the current page and is never a link. */
export type BreadcrumbItem = {
  id: string
  label: string
  /** Where the level lives. With an href the level is a real link; without one it is a button that calls `onNavigate`. */
  href?: string
}

/** Every breadcrumb variant takes these props: the path from the top level down to the current page. */
export type BreadcrumbProps = {
  items: BreadcrumbItem[]
  /** Called with the item's id when a level is chosen, also for levels that have an href (for client-side routing). */
  onNavigate?: (id: string) => void
}

export const sample: BreadcrumbProps = {
  items: [
    { id: "numbers", label: "Numbers", href: "#numbers" },
    { id: "porting", label: "Porting", href: "#porting" },
    { id: "port-in-4821", label: "Port-in #4821" },
  ],
}
