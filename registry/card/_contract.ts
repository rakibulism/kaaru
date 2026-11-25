import type { ReactNode } from "react"

/** Every card variant takes these props. A card frames any content. */
export type CardProps = {
  title: string
  subtitle: string
  /** Short text link or button label in the card's corner. */
  action?: string
  onAction?: () => void
  children: ReactNode
}

export const sample = {
  title: "Fulfillment",
  subtitle: "Orders shipped within 24 hours",
  action: "Details",
  figure: "92.4%",
  note: "Target is 90%. Friday's backlog cleared by 11:00.",
}
