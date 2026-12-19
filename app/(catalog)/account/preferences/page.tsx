import type { Metadata } from "next"

import { PreferencesPage } from "@/components/account/account-pages"

export const metadata: Metadata = { title: "Preferences", robots: { index: false } }

export default function Page() {
  return <PreferencesPage />
}
