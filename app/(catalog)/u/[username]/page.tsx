import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { PublicProfile } from "@/components/account/public-profile"
import { normalizeAvatar } from "@/lib/avatar"
import { FILTERS, TABS } from "@/lib/contributions"
import { one } from "@/lib/server/db"
import { followCounts, isFollowing } from "@/lib/server/follows"
import { contributions } from "@/lib/server/github"
import { currentUser } from "@/lib/server/session"
import type { UserRow } from "@/lib/server/users"

type Params = { params: Promise<{ username: string }> }
type Search = { searchParams: Promise<{ tab?: string; show?: string }> }

async function profile(username: string) {
  const name = decodeURIComponent(username).toLowerCase()
  return one<UserRow>("SELECT * FROM users WHERE username = ? AND is_public = 1", [name])
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const u = await profile((await params).username)
  if (!u) return { title: "Profile not found", robots: { index: false } }
  return { title: `${u.first_name} ${u.last_name}`.trim(), description: `@${u.username} on Kaaru`, robots: { index: false } }
}

export default async function ProfilePage({ params, searchParams }: Params & Search) {
  const u = await profile((await params).username)
  // Private and missing look the same, so a private profile's existence doesn't leak.
  if (!u) notFound()
  const [items, counts, viewer] = await Promise.all([u.github_login ? contributions(u.github_login) : [], followCounts(u.id), currentUser()])
  const follows = viewer && viewer.id !== u.id ? await isFollowing(viewer.id, u.id) : false
  const q = await searchParams
  const tab = TABS.find((t) => t === q.tab) ?? null
  const show = FILTERS.find((f) => f === q.show) ?? null
  return (
    <PublicProfile
      name={`${u.first_name} ${u.last_name}`.trim()}
      username={u.username!}
      avatar={normalizeAvatar(u.avatar ? JSON.parse(u.avatar) : null, u.id)}
      joined={u.created_at}
      github={u.github_login}
      items={items}
      follow={{ ...counts, viewer: !viewer ? "anon" : viewer.id === u.id ? "self" : "other", viewerFollows: follows }}
      tab={tab}
      show={show}
    />
  )
}
