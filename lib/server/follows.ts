import "server-only"

import type { Person } from "@/lib/people"
import { all, now, one, run } from "./db"
import { toPerson } from "./people"

/** Only people with public profiles count or show, on either side. */
const PUBLIC = "u.is_public = 1 AND u.username IS NOT NULL"
const COLUMNS = "u.id, u.first_name, u.last_name, u.username, u.avatar, u.github_login, u.created_at"

export async function followCounts(userId: string) {
  const [a, b] = await Promise.all([
    one<{ n: number }>(`SELECT COUNT(*) AS n FROM follows f JOIN users u ON u.id = f.follower_id WHERE f.followee_id = ? AND ${PUBLIC}`, [userId]),
    one<{ n: number }>(`SELECT COUNT(*) AS n FROM follows f JOIN users u ON u.id = f.followee_id WHERE f.follower_id = ? AND ${PUBLIC}`, [userId]),
  ])
  return { followers: Number(a?.n ?? 0), following: Number(b?.n ?? 0) }
}

export async function isFollowing(followerId: string, followeeId: string) {
  return !!(await one("SELECT 1 FROM follows WHERE follower_id = ? AND followee_id = ?", [followerId, followeeId]))
}

type Row = Parameters<typeof toPerson>[0]

/** Who follows this person, newest first. */
export async function followersOf(userId: string): Promise<Person[]> {
  const rows = await all<Row>(
    `SELECT ${COLUMNS} FROM follows f JOIN users u ON u.id = f.follower_id WHERE f.followee_id = ? AND ${PUBLIC} ORDER BY f.created_at DESC LIMIT 500`,
    [userId],
  )
  return rows.map(toPerson)
}

/** Who this person follows, newest first. */
export async function followingOf(userId: string): Promise<(Person & { githubKey: string | null })[]> {
  const rows = await all<Row>(
    `SELECT ${COLUMNS} FROM follows f JOIN users u ON u.id = f.followee_id WHERE f.follower_id = ? AND ${PUBLIC} ORDER BY f.created_at DESC LIMIT 500`,
    [userId],
  )
  return rows.map((r) => ({ ...toPerson(r), githubKey: r.github_login?.toLowerCase() ?? null }))
}

export const addFollow = (followerId: string, followeeId: string) =>
  run("INSERT OR IGNORE INTO follows (follower_id, followee_id, created_at) VALUES (?, ?, ?)", [followerId, followeeId, now()])

export const removeFollow = (followerId: string, followeeId: string) =>
  run("DELETE FROM follows WHERE follower_id = ? AND followee_id = ?", [followerId, followeeId])

const WINDOW = 10 * 60 * 1000
const LIMIT = 60

/** True once someone has followed or unfollowed too often lately. Counted in the attempts table. */
export async function followLimited(userId: string) {
  const key = `follow:${userId}`
  const r = await one<{ n: number }>("SELECT COUNT(*) AS n FROM attempts WHERE key = ? AND at > ?", [key, now() - WINDOW])
  if (Number(r?.n ?? 0) >= LIMIT) return true
  await run("INSERT INTO attempts (key, at) VALUES (?, ?)", [key, now()])
  return false
}
