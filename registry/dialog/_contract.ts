/** Every dialog variant takes these props. */
export type DialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  confirmLabel: string
  cancelLabel?: string
  tone?: "default" | "critical"
  onConfirm?: () => void
  /**
   * "modal" (default) uses the native <dialog> top layer.
   * "inline" renders the panel in place, for previews and docs.
   */
  presentation?: "modal" | "inline"
}

export const sample: Omit<DialogProps, "open" | "onOpenChange"> = {
  title: "Refund order #10479?",
  description: "Daniel Okafor gets $22.00 back to the card he paid with. It takes 3 to 5 business days and can't be undone.",
  confirmLabel: "Refund $22.00",
  cancelLabel: "Keep order",
  tone: "critical",
}
