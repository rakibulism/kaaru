import type { Metadata } from "next"

import { SignInMethodsPage } from "@/components/account/account-pages"
import { isOAuth } from "@/lib/oauth-providers"
import { readyProviders } from "@/lib/server/oauth"

export const metadata: Metadata = { title: "Sign-in methods", robots: { index: false } }

export default async function SignInMethods({ searchParams }: { searchParams: Promise<{ taken?: string; github?: string }> }) {
  const { taken, github } = await searchParams
  const which = isOAuth(taken) ? taken : github === "taken" ? "github" : undefined
  return <SignInMethodsPage taken={which} providers={readyProviders()} />
}
