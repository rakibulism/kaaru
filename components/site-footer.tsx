import Link from "next/link"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { GithubIcon } from "@hugeicons/core-free-icons"

import { CONTRIBUTING, DISCUSSIONS, REPO, REPO_NAME, REPORT_BUG, REQUEST_COMPONENT, SECURITY } from "@/lib/repo"
import { repoStars } from "@/lib/server/github"

const PHONE = "@media (max-width: 639px)"

type Item = { href: string; label: string; out?: boolean }

const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: "Catalog",
    items: [
      { href: "/", label: "Components" },
      { href: "/looks", label: "Looks" },
      { href: "/connect", label: "MCP server" },
      { href: "/people", label: "People" },
    ],
  },
  {
    title: "Open source",
    items: [
      { href: REPO, label: "Code on GitHub", out: true },
      { href: CONTRIBUTING, label: "How to contribute", out: true },
      { href: DISCUSSIONS, label: "Discussions", out: true },
      { href: REQUEST_COMPONENT, label: "Ask for a component", out: true },
      { href: REPORT_BUG, label: "Report a bug", out: true },
    ],
  },
  {
    title: "Kaaru",
    items: [
      { href: "/privacy-policy", label: "Privacy" },
      { href: "/terms-of-services", label: "Terms" },
      { href: SECURITY, label: "Security", out: true },
    ],
  },
]

/** The foot of every catalog page: that Kaaru is open source, where its code lives, and the rest of the site. */
export async function SiteFooter() {
  const stars = await repoStars()
  return (
    <footer {...stylex.props(st.foot)}>
      <div {...stylex.props(st.lead)}>
        <p {...stylex.props(st.line)}>
          <strong {...stylex.props(st.strong)}>Kaaru is open source.</strong> Every component, the site and each request live on GitHub, so you
          can read the code, ask for a part or send one in.
        </p>
        <a href={REPO} rel="noopener" target="_blank" data-sound="link" {...stylex.props(st.repo)}>
          <HugeiconsIcon icon={GithubIcon} size={18} strokeWidth={1.6} />
          <span>{REPO_NAME}</span>
          {stars !== null ? (
            <span {...stylex.props(st.stars)}>
              {stars.toLocaleString("en-US")} {stars === 1 ? "star" : "stars"}
            </span>
          ) : null}
        </a>
      </div>
      <nav aria-label="Site" {...stylex.props(st.groups)}>
        {GROUPS.map((g) => (
          <div key={g.title} {...stylex.props(st.group)}>
            <p {...stylex.props(st.title)}>{g.title}</p>
            <ul {...stylex.props(st.list)}>
              {g.items.map((i) => (
                <li key={i.href}>
                  {i.out ? (
                    <a href={i.href} rel="noopener" target="_blank" data-sound="link" {...stylex.props(st.link)}>
                      {i.label}
                    </a>
                  ) : (
                    <Link href={i.href} {...stylex.props(st.link)}>
                      {i.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </footer>
  )
}

const st = stylex.create({
  foot: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: { default: 48, [PHONE]: 32 },
    paddingTop: { default: 40, [PHONE]: 32 },
    paddingBottom: "max(40px, env(safe-area-inset-bottom))",
    paddingLeft: { default: "max(20px, env(safe-area-inset-left))", [PHONE]: "max(16px, env(safe-area-inset-left))" },
    paddingRight: { default: "max(20px, env(safe-area-inset-right))", [PHONE]: "max(16px, env(safe-area-inset-right))" },
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "var(--k-line)",
  },
  lead: { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16, flexBasis: 360, flexGrow: 1, maxWidth: 460 },
  line: { margin: 0, fontSize: 15, lineHeight: "23px", color: "var(--k-muted)", textWrap: "pretty" },
  strong: { fontWeight: 500, color: "var(--k-text)" },
  repo: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 40,
    paddingInline: 14,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--k-line-strong)",
    borderRadius: 999,
    color: "var(--k-text)",
    fontSize: 14,
    fontWeight: 500,
    textDecoration: "none",
    backgroundColor: { default: "transparent", ":hover": "var(--k-fill)" },
    transitionProperty: "background-color",
    transitionDuration: "120ms",
  },
  stars: {
    paddingLeft: 8,
    borderLeftWidth: 1,
    borderLeftStyle: "solid",
    borderLeftColor: "var(--k-line)",
    color: "var(--k-muted)",
    fontWeight: 400,
    fontVariantNumeric: "tabular-nums",
  },
  groups: { display: "flex", flexWrap: "wrap", gap: { default: 56, [PHONE]: 32 } },
  group: { display: "flex", flexDirection: "column", gap: 10, minWidth: 120 },
  title: { margin: 0, fontSize: 13, color: "var(--k-faint)" },
  list: { margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 },
  link: {
    fontSize: 14,
    color: "var(--k-text)",
    textDecoration: { default: "none", ":hover": "underline" },
    textUnderlineOffset: 3,
  },
})
