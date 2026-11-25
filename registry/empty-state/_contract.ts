import type { IconSvgElement } from "@hugeicons/react"
import { CallIcon } from "@hugeicons/core-free-icons"

/** Every empty-state variant takes these props. */
export type EmptyStateProps = {
  icon: IconSvgElement
  title: string
  description: string
  action?: string
  secondaryAction?: string
  onAction?: () => void
  onSecondaryAction?: () => void
}

export const sample: EmptyStateProps = {
  icon: CallIcon,
  title: "No calls on this line yet",
  description: "Calls show up here as soon as the number rings. Share it, or route an existing line to it.",
  action: "Share number",
  secondaryAction: "Set up routing",
}
