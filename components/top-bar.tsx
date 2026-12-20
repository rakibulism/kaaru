"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { GithubIcon, Menu01Icon } from "@hugeicons/core-free-icons"

import { setDockSlot, useDocked } from "@/lib/hero-dock"
import { REPO } from "@/lib/repo"

import { AccountMenu } from "./account/account-menu"
import { AGENT_FILES, AgentsMenu } from "./agents-menu"
import { Collection } from "./collection"
import { KaaruLogo, KaaruMark } from "./logo"
import { Search } from "./search"
import { Sheet } from "./sheet"
import { ThemeToggle } from "./theme-toggle"

const PHONE = "@media (max-width: 639px)"
// Below 768px the section links and "For agents" don't fit beside search and the icons, so they
// move into the menu sheet, as on phones.
const SHEET_NAV = "@media (max-width: 767px)"
// Matches the width where the search pill becomes an icon (components/search.tsx).
const COMPACT = "@media (max-width: 1039px)"

// Looks aren't here: they're a way to browse the catalog, reached from its side rail, the home
// search and the footer. Every text link sits here on the left; the right side keeps icons and the one account action.
// "For agents" (the MCP server page and the files agents read) is a menu at the end of this row.
const NAV = [
  { href: "/", label: "Components" },
  { href: "/people", label: "People" },
]

/** Which top-level section a path belongs to; category, variant and look pages are Components. */
function sectionOf(pathname: string) {
  if (pathname === "/connect") return "/connect"
  if (pathname === "/people" || pathname.startsWith("/u/")) return "/people"
  return "/"
}

type Props = {
  /** Overrides the section read from the path; null marks none, as on a 404. */
  section?: string | null
}

export function TopBar({ section }: Props = {}) {
  const pathname = usePathname()
  const current = section === undefined ? sectionOf(pathname) : section
  const [menu, setMenu] = useState(false)
  // Home leads with its own large search, so the bar holds no second one: it keeps a slot that
  // the hero's search docks into once it scrolls under the bar.
  const home = pathname === "/"
  const docked = useDocked() && home

  useEffect(() => setMenu(false), [pathname])

  return (
    // data-pinned: globals.css gives everything inside a negative scroll-margin, so focusing a
    // control in this sticky bar doesn't scroll the page to clear the scroll-padding.
    <header data-pinned="bar" {...stylex.props(styles.bar, home && styles.barHome)}>
      {/* Progressive blur: stacked layers, each blurring more and masked to a lower band, so the
          page fades into the bar instead of meeting a hard edge. */}
      <div aria-hidden {...stylex.props(styles.blur)}>
        {[styles.blur0, styles.blur1, styles.blur2, styles.blur3, styles.blur4].map((layer, i) => (
          <span key={i} {...stylex.props(styles.blurLayer, layer)} />
        ))}
        <span {...stylex.props(styles.tint)} />
      </div>
      <div {...stylex.props(styles.left)}>
        <Link href="/" aria-label="Kaaru home" {...stylex.props(styles.home)}>
          {/* With search docked, phones keep only the mark to give the field room. */}
          <span {...stylex.props(docked && styles.phoneHide)}>
            <KaaruLogo size={22} />
          </span>
          {docked ? (
            <span {...stylex.props(styles.phoneOnly)}>
              <KaaruMark size={22} />
            </span>
          ) : null}
        </Link>
        <nav aria-label="Sections" data-hover-group="" {...stylex.props(styles.nav, docked && styles.navDocked)}>
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              data-hover-item=""
              aria-current={current === n.href ? "page" : undefined}
              {...stylex.props(styles.navLink, current === n.href && styles.navLinkOn)}
            >
              {n.label}
            </Link>
          ))}
          <AgentsMenu current={current === "/connect"} />
        </nav>
      </div>

      {home ? (
        <div ref={setDockSlot} {...stylex.props(styles.dockSlot)} />
      ) : (
        <div {...stylex.props(styles.center)}>
          <Search />
        </div>
      )}

      <div data-hover-group="" {...stylex.props(styles.right)}>
        {/* Kaaru is open source: the code is one click away. In the menu sheet below 768px. */}
        <a
          href={REPO}
          rel="noopener"
          target="_blank"
          data-hover-item=""
          data-sound="link"
          aria-label="Kaaru on GitHub"
          data-tip=""
          {...stylex.props(styles.iconLink, docked && styles.iconLinkDocked)}
        >
          <HugeiconsIcon icon={GithubIcon} size={18} strokeWidth={1.6} />
        </a>
        <Collection />
        <ThemeToggle />
        {/* Utilities to the left of the line, the account to its right. */}
        <span aria-hidden {...stylex.props(styles.divider)} />
        <AccountMenu />
        <button
          type="button"
          onClick={() => setMenu(true)}
          data-hover-item=""
          aria-label="Open menu"
          aria-haspopup="dialog"
          {...stylex.props(styles.menuButton, docked && styles.menuButtonDocked)}
        >
          <HugeiconsIcon icon={Menu01Icon} size={18} strokeWidth={1.6} />
        </button>
      </div>

      <Sheet open={menu} onClose={() => setMenu(false)} title="Menu">
        <nav aria-label="Sections" data-hover-group="" {...stylex.props(styles.sheetNav)}>
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setMenu(false)}
              data-hover-item=""
              aria-current={current === n.href ? "page" : undefined}
              {...stylex.props(styles.sheetLink, current === n.href && styles.navLinkOn)}
            >
              {n.label}
            </Link>
          ))}
          <a href={REPO} rel="noopener" target="_blank" data-hover-item="" {...stylex.props(styles.sheetLink, styles.sheetIconLink)}>
            <HugeiconsIcon icon={GithubIcon} size={18} strokeWidth={1.6} />
            Code on GitHub
          </a>
          <p {...stylex.props(styles.sheetLabel)}>For agents</p>
          <Link
            href="/connect"
            onClick={() => setMenu(false)}
            data-hover-item=""
            aria-current={current === "/connect" ? "page" : undefined}
            {...stylex.props(styles.sheetLink, current === "/connect" && styles.navLinkOn)}
          >
            MCP server
          </Link>
          {AGENT_FILES.map((f) => (
            <a key={f.href} href={f.href} data-hover-item="" {...stylex.props(styles.sheetLink, styles.mono)}>
              {f.label}
            </a>
          ))}
        </nav>
      </Sheet>
    </header>
  )
}

const styles = stylex.create({
  bar: {
    // Stays on top while the page scrolls under it.
    position: "sticky",
    top: 0,
    zIndex: 20,
    display: "grid",
    // Search is centered while it is a pill; once it shrinks to an icon it joins the right side.
    // The sides never get narrower than what they hold, so the middle stays centered when there is
    // room and gives way when there isn't, instead of the sides running into it.
    gridTemplateColumns: { default: "minmax(max-content, 1fr) auto minmax(max-content, 1fr)", [COMPACT]: "minmax(0, 1fr) auto auto" },
    alignItems: "center",
    columnGap: { default: 12, [COMPACT]: 4 },
    height: { default: 72, [PHONE]: 56 },
    // Clear of the notch when a phone is on its side.
    paddingLeft: { default: "max(20px, env(safe-area-inset-left))", [PHONE]: "max(12px, env(safe-area-inset-left))" },
    paddingRight: { default: "max(20px, env(safe-area-inset-right))", [PHONE]: "max(12px, env(safe-area-inset-right))" },
  },
  // On home the middle column is the docked search, which takes what room the sides leave.
  barHome: {
    gridTemplateColumns: {
      default: "minmax(max-content, 1fr) minmax(0, 440px) minmax(max-content, 1fr)",
      [COMPACT]: "auto minmax(0, 1fr) auto",
    },
  },
  blur: { position: "absolute", insetInline: 0, top: 0, height: "calc(100% + 24px)", zIndex: -1, pointerEvents: "none" },
  blurLayer: { position: "absolute", inset: 0 },
  blur0: { backdropFilter: "blur(1px)", maskImage: "linear-gradient(to bottom, #000 0%, #000 60%, transparent 100%)" },
  blur1: { backdropFilter: "blur(2px)", maskImage: "linear-gradient(to bottom, #000 0%, #000 50%, transparent 85%)" },
  blur2: { backdropFilter: "blur(4px)", maskImage: "linear-gradient(to bottom, #000 0%, #000 40%, transparent 72%)" },
  blur3: { backdropFilter: "blur(8px)", maskImage: "linear-gradient(to bottom, #000 0%, #000 30%, transparent 60%)" },
  blur4: { backdropFilter: "blur(16px)", maskImage: "linear-gradient(to bottom, #000 0%, transparent 48%)" },
  tint: {
    position: "absolute",
    inset: 0,
    backgroundImage: "linear-gradient(to bottom, var(--k-bar) 0%, var(--k-bar) 45%, transparent 100%)",
  },
  left: { display: "flex", alignItems: "center", gap: 16, minWidth: 0 },
  home: {
    display: "inline-flex",
    alignItems: "center",
    height: 36,
    paddingInline: 4,
    borderRadius: 10,
    color: "var(--k-text)",
    textDecoration: "none",
    flexShrink: 0,
  },
  nav: { display: { default: "flex", [SHEET_NAV]: "none" }, alignItems: "center", gap: 4 },
  navLink: {
    display: "inline-flex",
    alignItems: "center",
    height: 36,
    paddingInline: 13,
    borderRadius: 999,
    color: "var(--k-text)",
    // No hover fill of its own: the flying highlight (components/flying-hover.tsx) is the hover.
    backgroundColor: "transparent",
    fontSize: 14,
    fontWeight: 500,
    textDecoration: "none",
    whiteSpace: "nowrap",
    transitionProperty: "background-color",
    transitionDuration: "120ms",
  },
  // The soft tint, clearly stronger than the flying hover (--k-fill), so a hover never reads as the selection.
  navLinkOn: { backgroundColor: "var(--k-tint)" },
  center: { display: "flex", justifyContent: "center" },
  dockSlot: {
    display: "flex",
    justifyContent: "center",
    minWidth: 0,
    width: "100%",
    maxWidth: 440,
    justifySelf: "center",
  },
  // Docked between 768 and 1039px, the section links and For agents step aside for the field and
  // the menu button stands in for them, as on phones. They come back when the hero is in view.
  navDocked: { display: { default: "flex", [COMPACT]: "none" } },
  menuButtonDocked: { display: { default: "none", [COMPACT]: "inline-grid" } },
  phoneHide: { display: { default: "inline", [PHONE]: "none" } },
  phoneOnly: { display: { default: "none", [PHONE]: "inline" } },
  // Hugs its controls (justifySelf), so its box doesn't stretch across the empty bar.
  right: { display: "flex", alignItems: "center", justifyContent: "flex-end", justifySelf: "end", gap: 4, minWidth: 0 },
  divider: { width: 1, height: 20, marginInline: { default: 6, [PHONE]: 2 }, backgroundColor: "var(--k-line-strong)", flexShrink: 0 },
  iconLink: {
    display: { default: "inline-grid", [SHEET_NAV]: "none" },
    placeItems: "center",
    flexShrink: 0,
    width: 36,
    height: 36,
    borderRadius: 999,
    color: "var(--k-text)",
    textDecoration: "none",
  },
  iconLinkDocked: { display: { default: "inline-grid", [COMPACT]: "none" } },
  sheetIconLink: { gap: 10 },
  menuButton: {
    display: { default: "none", [SHEET_NAV]: "inline-grid" },
    placeItems: "center",
    width: 36,
    height: 36,
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--k-line-strong)",
    borderRadius: 999,
    backgroundColor: "transparent",
    color: "var(--k-text)",
    cursor: "pointer",
  },
  sheetNav: { display: "flex", flexDirection: "column", gap: 2 },
  sheetLink: {
    display: "flex",
    alignItems: "center",
    height: 44,
    paddingInline: 12,
    borderRadius: 14,
    color: "var(--k-text)",
    backgroundColor: "transparent",
    fontSize: 16,
    textDecoration: "none",
  },
  sheetLabel: {
    margin: 0,
    marginTop: 16,
    marginBottom: 4,
    paddingInline: 12,
    fontSize: 12,
    letterSpacing: "0.02em",
    textTransform: "uppercase",
    color: "var(--k-faint)",
  },
  mono: { fontFamily: "var(--font-mono), ui-monospace, monospace", fontSize: 14, color: "var(--k-muted)" },
})
