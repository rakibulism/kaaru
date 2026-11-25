import type { IconSvgElement } from "@hugeicons/react"
import { DeliveryTruck01Icon } from "@hugeicons/core-free-icons"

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
  icon: DeliveryTruck01Icon,
  title: "No shipments today yet",
  description: "Orders you mark as packed show up here with their carrier and tracking number.",
  action: "Pack an order",
  secondaryAction: "Connect a carrier",
}
