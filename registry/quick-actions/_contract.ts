import type { IconSvgElement } from "@hugeicons/react"
import { CallAddIcon, Invoice01Icon, UserAdd01Icon, WorkflowSquare01Icon } from "@hugeicons/core-free-icons"

/** Every quick-actions variant takes these props: a card of common shortcuts. */
export type QuickAction = { id: string; label: string; description?: string; icon: IconSvgElement }

export type QuickActionsProps = {
  title: string
  subtitle: string
  actions: QuickAction[]
  onAction?: (id: string) => void
}

export const sample: QuickActionsProps = {
  title: "Quick actions",
  subtitle: "What admins do most",
  actions: [
    { id: "number", label: "Buy a number", description: "Local, toll-free or mobile", icon: CallAddIcon },
    { id: "user", label: "Add a user", description: "Assign a line and a device", icon: UserAdd01Icon },
    { id: "flow", label: "Edit call flow", description: "Hours, menus and overflow", icon: WorkflowSquare01Icon },
    { id: "invoice", label: "Download invoice", description: "November, $4,218.40", icon: Invoice01Icon },
  ],
}
