import type { Metadata } from "next"

import { PrivacyPage } from "@/components/account/account-pages"

export const metadata: Metadata = { title: "Privacy and data", robots: { index: false } }

export default function Page() {
  return <PrivacyPage />
}
