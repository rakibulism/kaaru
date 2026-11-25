import type { IconSvgElement } from "@hugeicons/react"
import { HelpCircleIcon, Notification01Icon } from "@hugeicons/core-free-icons"

/** Every top-bar variant takes these props: the strip above the page. */
export type TopBarAction = { id: string; label: string; icon: IconSvgElement; badge?: number }

/** A section link shown in the bar, for products whose main nav lives at the top. */
export type TopBarNavItem = { id: string; label: string }

export type TopBarProps = {
  /** Workspace or account name, often with a switcher. */
  workspace: string
  searchPlaceholder: string
  actions: TopBarAction[]
  user: { name: string; role: string; avatar: string }
  onAction?: (id: string) => void
  /** Optional section links. Variants with in-bar nav show them; others ignore them. */
  nav?: TopBarNavItem[]
  activeNavId?: string
  onNavigate?: (id: string) => void
}

export const sample: TopBarProps = {
  workspace: "Halden Voice",
  searchPlaceholder: "Search numbers, users, calls…",
  actions: [
    { id: "help", label: "Help", icon: HelpCircleIcon },
    { id: "alerts", label: "Alerts", icon: Notification01Icon, badge: 3 },
  ],
  user: { name: "Faisal Rahman", role: "Admin", avatar: "/avatars/faisal.svg" },
  nav: [
    { id: "overview", label: "Overview" },
    { id: "calls", label: "Calls" },
    { id: "numbers", label: "Numbers" },
    { id: "billing", label: "Billing" },
  ],
  activeNavId: "overview",
}
