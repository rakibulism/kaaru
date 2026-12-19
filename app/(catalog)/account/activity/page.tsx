import type { Metadata } from "next"

import { ActivityPage } from "@/components/account/account-pages"

export const metadata: Metadata = { title: "Activity", robots: { index: false } }

export default function Page() {
  return <ActivityPage />
}
