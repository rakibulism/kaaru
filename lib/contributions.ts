// Plain helpers for profile contributions, usable on the server and in the browser.

import type { Contribution } from "@/lib/server/github"

/** "Dec 19", with the year only when it isn't this year. */
export const short = (t: string) => {
  const d = new Date(t)
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", ...(d.getFullYear() === new Date().getFullYear() ? {} : { year: "numeric" }) }).format(d)
}

/** On the shelf: work that led to a component in the catalog, shown as that component. */
export const onShelf = (i: Contribution) => (i.outcome === "added" && !!i.category) || ((i.outcome === "built" || i.outcome === "fixed") && !!i.variant)

/** One shelf card per component, however many requests or pull requests led to it. */
export type ShelfGroup = { key: string; items: Contribution[] }

export function groupShelf(items: Contribution[]): ShelfGroup[] {
  const by = new Map<string, Contribution[]>()
  for (const i of items.filter(onShelf)) {
    const key = i.variant ?? `category:${i.category}`
    by.set(key, [...(by.get(key) ?? []), i])
  }
  const last = (g: Contribution[]) => g.reduce((m, i) => ((i.doneAt ?? "") > m ? (i.doneAt ?? "") : m), "")
  return [...by.entries()].map(([key, g]) => ({ key, items: g })).sort((a, b) => last(b.items).localeCompare(last(a.items)))
}

/** The profile's tabs and its logs' filters, as they appear in the address. */
export type Tab = "kaaru" | "submitted" | "requested"
export const TABS: Tab[] = ["kaaru", "submitted", "requested"]
export type Filter = "all" | "done" | "waiting" | "closed"
export const FILTERS: Filter[] = ["all", "done", "waiting", "closed"]
