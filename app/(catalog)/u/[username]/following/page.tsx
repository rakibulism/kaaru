import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { FollowList } from "@/components/account/follow-list"
import { one } from "@/lib/server/db"
import { followingOf } from "@/lib/server/follows"

type Params = { params: Promise<{ username: string }> }
type U = { id: string; first_name: string; last_name: string; username: string }

const find = async (raw: string) =>
  one<U>("SELECT id, first_name, last_name, username FROM users WHERE username = ? AND is_public = 1", [decodeURIComponent(raw).toLowerCase()])

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const u = await find((await params).username)
  return u ? { title: `Who ${`${u.first_name} ${u.last_name}`.trim()} follows`, robots: { index: false } } : { title: "Profile not found", robots: { index: false } }
}

export default async function FollowingPage({ params }: Params) {
  const u = await find((await params).username)
  if (!u) notFound()
  return <FollowList name={`${u.first_name} ${u.last_name}`.trim() || u.username} username={u.username} kind="following" people={await followingOf(u.id)} />
}
