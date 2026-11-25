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
  title: "Service level",
  subtitle: "Calls answered within 20 seconds",
  action: "Details",
  figure: "87.6%",
  note: "Target is 80%. The 4 pm dip recovered by 4:40.",
}
