import type { IconSvgElement } from "@hugeicons/react"
import {
  Analytics01Icon,
  CallIcon,
  DashboardSquare01Icon,
  HelpCircleIcon,
  Invoice01Icon,
  Settings01Icon,
  SmartPhone01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons"

/** Every sidebar variant takes these props, so variants swap freely. */
export type SidebarItem = { id: string; label: string; icon: IconSvgElement; badge?: number }

export type SidebarProps = {
  brand: { name: string; logo?: string }
  items: SidebarItem[]
  /** Pinned to the bottom: settings, help. */
  secondary?: SidebarItem[]
  activeId: string
  user: { name: string; role: string; avatar: string }
  onSelect?: (id: string) => void
}

export const sample: SidebarProps = {
  brand: { name: "Halden Voice" },
  items: [
    { id: "overview", label: "Overview", icon: DashboardSquare01Icon },
    { id: "calls", label: "Calls", icon: CallIcon, badge: 12 },
    { id: "numbers", label: "Numbers", icon: SmartPhone01Icon },
    { id: "users", label: "Users", icon: UserGroupIcon },
    { id: "billing", label: "Billing", icon: Invoice01Icon, badge: 1 },
    { id: "reports", label: "Reports", icon: Analytics01Icon },
  ],
  secondary: [
    { id: "settings", label: "Settings", icon: Settings01Icon },
    { id: "help", label: "Help", icon: HelpCircleIcon },
  ],
  activeId: "overview",
  user: { name: "Faisal Rahman", role: "Admin", avatar: "/avatars/faisal.svg" },
}
