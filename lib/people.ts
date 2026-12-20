import type { AvatarSpec } from "@/lib/avatar"

/** A person with a public profile, as search, the people page and follow lists show them. Never private fields. */
export type Person = {
  username: string
  name: string
  avatar: AvatarSpec
  joined: number
  /** Their GitHub username, which already shows on their public profile. */
  github: string | null
}

export const profileHref = (username: string) => `/u/${encodeURIComponent(username)}`
