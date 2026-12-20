import "server-only"

import { normalizeAvatar } from "@/lib/avatar"
import type { Person } from "@/lib/people"
import { all } from "./db"

/** Only what a public profile already shows. */
const COLUMNS = "id, first_name, last_name, username, avatar, github_login, created_at"
type Row = { id: string; first_name: string; last_name: string; username: string; avatar: string | null; github_login: string | null; created_at: number }

const parse = (s: string | null) => {
  try {
    return s ? JSON.parse(s) : null
  } catch {
    return null
  }
}

export const toPerson = (r: Row): Person => ({
  username: r.username,
  name: `${r.first_name} ${r.last_name}`.trim() || r.username,
  avatar: normalizeAvatar(parse(r.avatar), r.id),
  joined: Number(r.created_at),
  github: r.github_login,
})

const PUBLIC = "is_public = 1 AND username IS NOT NULL"
const like = (s: string) => s.replace(/[\\%_]/g, (c) => `\\${c}`)

/**
 * Public profiles whose username or name matches, best first: the exact username, then usernames
 * and names that start with the words, then any that contain them.
 */
export async function searchPeople(raw: string, limit = 6): Promise<Person[]> {
  const q = raw.trim().replace(/^@+/, "").toLowerCase().slice(0, 64)
  if (q.length < 2) return []
  const name = "lower(first_name || ' ' || last_name)"
  const rows = await all<Row>(
    `SELECT ${COLUMNS} FROM users
     WHERE ${PUBLIC} AND (username LIKE ? ESCAPE '\\' OR ${name} LIKE ? ESCAPE '\\')
     ORDER BY (username = ?) DESC, (username LIKE ? ESCAPE '\\' OR ${name} LIKE ? ESCAPE '\\') DESC, created_at
     LIMIT ?`,
    [`%${like(q)}%`, `%${like(q)}%`, q, `${like(q)}%`, `${like(q)}%`, limit],
  )
  return rows.map(toPerson)
}

/** Public profiles for these usernames, in the order given. */
export async function peopleByUsername(usernames: string[]): Promise<Person[]> {
  if (!usernames.length) return []
  const rows = await all<Row>(`SELECT ${COLUMNS} FROM users WHERE ${PUBLIC} AND username IN (${usernames.map(() => "?").join(",")})`, usernames)
  const by = new Map(rows.map((r) => [r.username, toPerson(r)]))
  return usernames.map((u) => by.get(u)).filter((p): p is Person => !!p)
}

/** Every public profile, newest first, for the people page. */
export async function allPeople(): Promise<(Person & { githubKey: string | null })[]> {
  const rows = await all<Row>(`SELECT ${COLUMNS} FROM users WHERE ${PUBLIC} ORDER BY created_at DESC`)
  return rows.map((r) => ({ ...toPerson(r), githubKey: r.github_login?.toLowerCase() ?? null }))
}
