import type { IconSvgElement } from "@hugeicons/react"
import {
  Analytics01Icon,
  DashboardSquare01Icon,
  DeliveryTruck01Icon,
  Invoice01Icon,
  Settings01Icon,
  ShoppingBag01Icon,
  UserGroupIcon,
  HelpCircleIcon,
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
  brand: { name: "Halden" },
  items: [
    { id: "overview", label: "Overview", icon: DashboardSquare01Icon },
    { id: "orders", label: "Orders", icon: ShoppingBag01Icon, badge: 12 },
    { id: "shipments", label: "Shipments", icon: DeliveryTruck01Icon },
    { id: "customers", label: "Customers", icon: UserGroupIcon },
    { id: "invoices", label: "Invoices", icon: Invoice01Icon, badge: 3 },
    { id: "reports", label: "Reports", icon: Analytics01Icon },
  ],
  secondary: [
    { id: "settings", label: "Settings", icon: Settings01Icon },
    { id: "help", label: "Help", icon: HelpCircleIcon },
  ],
  activeId: "overview",
  user: { name: "Faisal Rahman", role: "Operations lead", avatar: "/avatars/faisal.svg" },
}
