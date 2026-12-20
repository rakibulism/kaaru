"use server"

import { revalidatePath } from "next/cache"

import { one } from "@/lib/server/db"
import { addFollow, followCounts, followLimited, removeFollow } from "@/lib/server/follows"
import { currentUser } from "@/lib/server/session"
import type { Result } from "./validate"

type Done = Result<{ following: boolean; followers: number }>

/** Follows or unfollows the person with this public username, as the signed-in account. */
export async function setFollow(username: string, follow: boolean): Promise<Done> {
  const me = await currentUser()
  if (!me) return { ok: false, error: "Sign in to follow people." }
  const name = String(username).trim().toLowerCase().slice(0, 64)
  const them = await one<{ id: string }>("SELECT id FROM users WHERE username = ? AND is_public = 1", [name])
  if (!them) return { ok: false, error: "That profile isn't public anymore." }
  if (them.id === me.id) return { ok: false, error: "You can't follow yourself." }
  if (await followLimited(me.id)) return { ok: false, error: "That's a lot of follows at once. Try again in a few minutes." }
  if (follow) await addFollow(me.id, them.id)
  else await removeFollow(me.id, them.id)
  revalidatePath(`/u/${name}`)
  const { followers } = await followCounts(them.id)
  return { ok: true, following: follow, followers }
}
