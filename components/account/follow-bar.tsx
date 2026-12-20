"use client"

import { useState, useTransition } from "react"
import Link from "next/link"
import * as stylex from "@stylexjs/stylex"

import { setFollow } from "@/lib/actions/follow"
import { profileHref } from "@/lib/people"
import { toast } from "@/components/toast"

type Props = {
  username: string
  first: string
  followers: number
  following: number
  /** Who is looking: signed out, the profile's owner, or someone else (and whether they follow). */
  viewer: "anon" | "self" | "other"
  viewerFollows: boolean
}

const n = (x: number) => x.toLocaleString("en-US")

/** Follower and following counts, and the Follow button, under a public profile's name. */
export function FollowBar({ username, first, followers: initialFollowers, following, viewer, viewerFollows }: Props) {
  const [follows, setFollows] = useState(viewerFollows)
  const [followers, setFollowers] = useState(initialFollowers)
  const [pending, start] = useTransition()
  // "Following" turns into "Unfollow" under the pointer, so the click's effect is clear.
  const [over, setOver] = useState(false)
  const base = profileHref(username)

  const toggle = () => {
    const next = !follows
    // Shown at once; put back if the server says no.
    setFollows(next)
    setFollowers((c) => Math.max(0, c + (next ? 1 : -1)))
    start(async () => {
      const r = await setFollow(username, next)
      if (r.ok) {
        setFollowers(r.followers)
        toast(next ? `Following ${first}` : `Unfollowed ${first}`, "done", undefined, `follow-${username}`)
      } else {
        setFollows(!next)
        setFollowers((c) => Math.max(0, c + (next ? -1 : 1)))
        toast(r.error, "error")
      }
    })
  }

  return (
    <div {...stylex.props(st.bar)}>
      <p {...stylex.props(st.counts)}>
        <Link href={`${base}/followers`} {...stylex.props(st.count)}>
          <strong {...stylex.props(st.num)}>{n(followers)}</strong> {followers === 1 ? "follower" : "followers"}
        </Link>
        <Link href={`${base}/following`} {...stylex.props(st.count)}>
          <strong {...stylex.props(st.num)}>{n(following)}</strong> following
        </Link>
      </p>
      {viewer === "self" ? null : viewer === "anon" ? (
        <Link href={`/sign-in?${new URLSearchParams({ next: base })}`} {...stylex.props(st.button, st.follow)}>
          Follow
        </Link>
      ) : (
        <button
          type="button"
          onClick={toggle}
          disabled={pending}
          aria-pressed={follows}
          aria-label={`Follow ${first}`}
          onPointerEnter={() => setOver(true)}
          onPointerLeave={() => setOver(false)}
          data-sound="toggle"
          {...stylex.props(st.button, follows ? st.followingBtn : st.follow)}
        >
          {follows ? (
            <>
              <span {...stylex.props(st.label, over && st.hidden)}>Following</span>
              <span aria-hidden {...stylex.props(st.label, !over && st.hidden)}>
                Unfollow
              </span>
            </>
          ) : (
            "Follow"
          )}
        </button>
      )}
    </div>
  )
}

const st = stylex.create({
  bar: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: 16, marginTop: 8 },
  counts: { margin: 0, display: "flex", gap: 16, fontSize: 14, color: "var(--k-muted)" },
  count: { color: "inherit", textDecoration: { default: "none", ":hover": "underline" }, textUnderlineOffset: 3, whiteSpace: "nowrap" },
  num: { fontWeight: 500, color: "var(--k-text)", fontVariantNumeric: "tabular-nums" },
  button: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    height: 36,
    minWidth: 104,
    paddingInline: 18,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    font: "inherit",
    fontSize: 14,
    fontWeight: 500,
    textDecoration: "none",
    cursor: "pointer",
    ":disabled": { cursor: "progress" },
    ":focus-visible": { outline: "2px solid var(--k-focus)", outlineOffset: 2 },
  },
  follow: { backgroundColor: "var(--k-text)", borderColor: "var(--k-text)", color: "var(--k-canvas)" },
  followingBtn: { backgroundColor: { default: "transparent", ":hover": "var(--k-fill)" }, borderColor: "var(--k-line-strong)", color: "var(--k-text)" },
  // Both labels share one grid cell, so the button keeps its width when the word changes.
  label: { gridArea: "1 / 1" },
  hidden: { visibility: "hidden" },
})
