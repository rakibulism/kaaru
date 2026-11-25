/** Every mobile-header variant takes these props: the large-title header of a phone screen. */
export type MobileHeaderProps = {
  title: string
  subtitle?: string
  user: { name: string; avatar: string }
  /** Short label for the trailing button, e.g. "New". */
  action?: string
  onAction?: () => void
}

export const sample: MobileHeaderProps = {
  title: "Overview",
  subtitle: "Tuesday, November 25",
  user: { name: "Faisal Rahman", avatar: "/avatars/faisal.svg" },
  action: "New",
}
