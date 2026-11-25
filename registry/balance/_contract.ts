/** Every balance variant takes these props: prepaid credit or wallet, with auto top-up. */
export type BalanceProps = {
  title: string
  subtitle: string
  /** Formatted amount, e.g. "$1,284.50". */
  balance: string
  /** What the balance means in plain words, e.g. "Lasts about 12 days at this week's usage". */
  runway: string
  /** The same runway as a number, for variants that draw it, e.g. 12 of a 30-day month. */
  runwayDays?: { value: number; max: number }
  autoTopUp?: { enabled: boolean; threshold: string; amount: string }
  /** Spend so far against a cap, if there is one. */
  usage?: { label: string; value: number; max: number; caption: string }
  primaryAction?: string
  secondaryAction?: string
  onPrimaryAction?: () => void
  onSecondaryAction?: () => void
}

export const sample: BalanceProps = {
  title: "Balance",
  subtitle: "Prepaid credit",
  balance: "$1,284.50",
  runway: "Lasts about 12 days at this week's usage",
  runwayDays: { value: 12, max: 30 },
  autoTopUp: { enabled: true, threshold: "$200", amount: "$500" },
  usage: { label: "Monthly cap", value: 1716, max: 3000, caption: "$1,716 of $3,000 spent" },
  primaryAction: "Add credit",
  secondaryAction: "Top-up rules",
}
