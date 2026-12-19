"use client"

import { useEffect, type ReactNode } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import * as stylex from "@stylexjs/stylex"

import { signInHref, useAccount } from "@/lib/account"

const WIDE = "@media (min-width: 860px)"
const NARROW = "@media (max-width: 859px)"

/** The account's pages, as the sidebar lists them. */
export const ACCOUNT_NAV = [
  { group: "Account", items: [{ href: "/account", label: "Profile" }] },
  {
    group: "Settings and privacy",
    items: [
      { href: "/account/sign-in", label: "Sign-in methods" },
      { href: "/account/preferences", label: "Preferences" },
      { href: "/account/activity", label: "Activity" },
      { href: "/account/privacy", label: "Privacy and data" },
    ],
  },
]

/**
 * Every account page: the sidebar on the left (a wrapping row of links above the page on narrow
 * screens), the page on the right. Signed out, it sends you to sign in and back here; the page
 * only draws once the account has arrived, so each page can count on it.
 */
export function AccountShell({ children }: { children: ReactNode }) {
  const me = useAccount()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (me === null) router.replace(signInHref(pathname))
  }, [me, router, pathname])

  return (
    <div {...stylex.props(st.layout)}>
      <nav aria-label="Account" data-hover-group="" {...stylex.props(st.nav)}>
        {ACCOUNT_NAV.map((g) => (
          <div key={g.group} {...stylex.props(st.group)}>
            <h2 {...stylex.props(st.heading)}>{g.group}</h2>
            <ul {...stylex.props(st.list)}>
              {g.items.map((i) => {
                const on = pathname === i.href
                return (
                  <li key={i.href}>
                    <Link href={i.href} data-hover-item="" data-sound="link" aria-current={on ? "page" : undefined} {...stylex.props(st.link, on && st.linkOn)}>
                      {i.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div {...stylex.props(st.main)}>{me ? children : <p {...stylex.props(st.loading)}>Loading your account…</p>}</div>
    </div>
  )
}

const st = stylex.create({
  layout: {
    width: "100%",
    maxWidth: 1040,
    marginInline: "auto",
    display: "grid",
    gridTemplateColumns: { default: "1fr", [WIDE]: "208px minmax(0, 1fr)" },
    columnGap: 56,
    rowGap: 28,
    alignItems: "start",
  },
  nav: {
    display: "flex",
    flexDirection: { default: "row", [WIDE]: "column" },
    flexWrap: "wrap",
    gap: { default: 2, [WIDE]: 24 },
    position: { default: "static", [WIDE]: "sticky" },
    top: 92,
  },
  // Narrow: the groups melt into one wrapping row of links, without their headings.
  group: { display: { default: "contents", [WIDE]: "flex" }, flexDirection: "column", gap: 8, minWidth: 0 },
  heading: {
    display: { default: "none", [WIDE]: "block" },
    margin: 0,
    paddingInline: 12,
    fontSize: 12,
    lineHeight: "16px",
    fontWeight: 400,
    letterSpacing: "0.025em",
    textTransform: "uppercase",
    color: "var(--k-faint)",
  },
  list: { listStyle: "none", margin: 0, padding: 0, display: { default: "contents", [WIDE]: "flex" }, flexDirection: { default: "row", [WIDE]: "column" }, flexWrap: "wrap", gap: 2 },
  link: {
    display: "flex",
    alignItems: "center",
    minHeight: 32,
    paddingBlock: 6,
    paddingInline: 12,
    borderRadius: 14,
    color: "var(--k-muted)",
    backgroundColor: "transparent",
    outlineOffset: { default: null, ":focus-visible": -2 },
    fontSize: 14,
    lineHeight: "20px",
    textDecoration: "none",
    whiteSpace: "nowrap",
    transitionProperty: "background-color, color",
    transitionDuration: "120ms",
  },
  linkOn: { color: "var(--k-text)", backgroundColor: "var(--k-tint)", fontWeight: 500 },
  main: { minWidth: 0, maxWidth: { default: null, [NARROW]: 760 } },
  loading: { color: "var(--k-muted)", paddingTop: 40 },
})
