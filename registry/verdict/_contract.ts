/** Every verdict variant takes these props: the one-sentence answer at the top of a page, with what to do. */
export type VerdictProps = {
  /** A short label above the headline, e.g. "Right now". */
  eyebrow?: string
  headline: string
  body?: string
  /** The one recommended action. */
  action?: string
  /** A quieter alternative, shown as a text link. */
  altAction?: string
  tone?: "neutral" | "positive" | "warning" | "critical"
  onAction?: () => void
  onAltAction?: () => void
}

export const sample: VerdictProps = {
  eyebrow: "Right now",
  headline: "The sales queue is missing 1 in 5 calls since 4 pm.",
  body: "Two agents are on break and overflow sends callers to voicemail. One more agent on the queue brings the answer rate back above 90%.",
  action: "Add an overflow agent",
  altAction: "Open routing",
  tone: "warning",
}
