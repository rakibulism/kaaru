import type { IconSvgElement } from "@hugeicons/react"
import {
  Analytics01Icon,
  CallIcon,
  Invoice01Icon,
  Settings01Icon,
  SmartPhone01Icon,
  UserGroupIcon,
  WorkflowSquare01Icon,
} from "@hugeicons/core-free-icons"

/** Every command-palette variant takes these props: ⌘K search over pages, records and actions. */
export type CommandItem = {
  id: string
  label: string
  /** Heading the item is listed under, e.g. "Pages" or "Numbers". */
  group: string
  /** A short code or key shown in mono, e.g. a number or an id. */
  code?: string
  detail?: string
  icon?: IconSvgElement
}

export type CommandPaletteProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  placeholder: string
  items: CommandItem[]
  onSelect?: (id: string) => void
  emptyLabel: string
  /**
   * "modal" (default) uses the native <dialog> top layer.
   * "inline" renders the panel in place, for previews and docs.
   */
  presentation?: "modal" | "inline"
}

export const sample: Omit<CommandPaletteProps, "open" | "onOpenChange"> = {
  placeholder: "Search pages, numbers, people…",
  items: [
    { id: "overview", label: "Overview", group: "Pages", icon: Analytics01Icon },
    { id: "calls", label: "Calls", group: "Pages", icon: CallIcon },
    { id: "billing", label: "Billing", group: "Pages", icon: Invoice01Icon },
    { id: "routing", label: "Call routing", group: "Pages", icon: WorkflowSquare01Icon },
    { id: "n1", label: "Main line", group: "Numbers", code: "+1 415 555 0142", detail: "Sales queue", icon: SmartPhone01Icon },
    { id: "n2", label: "Support line", group: "Numbers", code: "+44 20 7946 0321", detail: "Support queue", icon: SmartPhone01Icon },
    { id: "u1", label: "Omar Siddiqui", group: "People", detail: "Agent · Support", icon: UserGroupIcon },
    { id: "u2", label: "Ravi Menon", group: "People", detail: "Team lead · Sales", icon: UserGroupIcon },
    { id: "s1", label: "Business hours", group: "Settings", detail: "Mon to Fri, 8 am to 6 pm", icon: Settings01Icon },
  ],
  emptyLabel: "Nothing matches that. Try a page, a number or a name.",
}
