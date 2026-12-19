"use client"

import { useRouter } from "next/navigation"
import { signOut } from "next-auth/react"
import * as stylex from "@stylexjs/stylex"

import { confirmAction } from "@/components/confirm"
import { PageHead } from "@/components/page-head"
import { toast } from "@/components/toast"
import { deleteAccount } from "@/lib/actions/account"
import { displayName, refreshAccount, useAccount, type Me } from "@/lib/account"
import type { OAuthId } from "@/lib/oauth-providers"
import { ActivitySection } from "./activity-section"
import { MethodsSection } from "./methods-section"
import { PrefsSection } from "./prefs-section"
import { ProfileSection, PublicSection } from "./profile-section"
import { Row, Section, SmallButton } from "./settings-ui"

const PHONE = "@media (max-width: 639px)"

// The account shell only draws a page once the account has arrived.
const useMe = () => useAccount() as Me

export function ProfilePage() {
  const me = useMe()
  return (
    <>
      <PageHead title="Profile" subtitle={`Signed in as ${displayName(me)}. Your name, your avatar, and what others see on your public page.`} />
      <div {...stylex.props(st.sections)}>
        <ProfileSection me={me} />
        <PublicSection me={me} />
      </div>
    </>
  )
}

export function SignInMethodsPage({ taken, providers }: { taken?: OAuthId; providers: OAuthId[] }) {
  const me = useMe()
  return (
    <>
      <PageHead title="Sign-in methods" subtitle="Every way you can get into your account. Keep at least two, so losing one never locks you out." />
      <MethodsSection me={me} taken={taken} providers={providers} bare />
    </>
  )
}

export function PreferencesPage() {
  return (
    <>
      <PageHead title="Preferences" subtitle="How Kaaru looks and sounds. Saved to your account, so they follow you to any device." />
      <PrefsSection bare />
    </>
  )
}

export function ActivityPage() {
  return (
    <>
      <PageHead title="Activity" subtitle="What happened in your account and where: sign-ins, changes, saves, searches and requests. Only you can see it." />
      <ActivitySection bare />
    </>
  )
}

export function PrivacyPage() {
  const router = useRouter()
  const remove = async () => {
    const yes = await confirmAction({
      title: "Delete your account?",
      body: "Your profile, saved parts, folders, sign-in methods and activity are deleted for good. This can't be undone.",
      confirm: "Delete account",
    })
    if (!yes) return
    const r = await deleteAccount()
    if (!r.ok) return toast(r.error, "error")
    await signOut({ redirect: false })
    await refreshAccount()
    toast("Your account is deleted")
    router.replace("/")
  }
  return (
    <>
      <PageHead title="Privacy and data" subtitle="What Kaaru keeps about you, and how to take it all away." />
      <div {...stylex.props(st.sections)}>
        <Section id="data" title="Your data" subtitle="Kept only to run your account. Never sold, never used for ads.">
          <Row title="What Kaaru keeps" value="Every piece of account data, why it's kept and who handles it." actions={<SmallButton onClick={() => router.push("/privacy-policy")}>Privacy policy</SmallButton>} />
          <Row title="Your activity log" value="Sign-ins, changes, saves and searches. Read it or clear it any time." actions={<SmallButton onClick={() => router.push("/account/activity")}>Open activity</SmallButton>} />
        </Section>
        <Section id="delete" title="Delete account" subtitle="Removes everything tied to your account. Components you copied stay in your projects.">
          <Row title="Delete this account" value="There's no undo." actions={<SmallButton onClick={remove}>Delete account</SmallButton>} />
        </Section>
      </div>
    </>
  )
}

const st = stylex.create({
  sections: { display: "flex", flexDirection: "column", gap: { default: 40, [PHONE]: 28 } },
})
