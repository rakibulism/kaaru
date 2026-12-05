"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import * as stylex from "@stylexjs/stylex"

import { KaaruLogo } from "./logo"
import { Search } from "./search"
import { ThemeToggle } from "./theme-toggle"

type NavCategory = { id: string; title: string; group: string; count: number }

const NARROW = "@media (max-width: 859px)"

export function CatalogNav({ categories, total }: { categories: NavCategory[]; total: number }) {
  const pathname = usePathname()
  const groups = [...new Set(categories.map((c) => c.group))]
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"))

  const link = (href: string, label: string, count: number) => (
    <li key={href}>
      <Link href={href} aria-current={isActive(href) ? "page" : undefined} {...stylex.props(styles.link, isActive(href) && styles.linkActive)}>
        <span>{label}</span>
        <span {...stylex.props(styles.count)}>{count}</span>
      </Link>
    </li>
  )

  return (
    <aside {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.top)}>
        <Link href="/" aria-label="Kaaru home" {...stylex.props(styles.wordmark)}>
          <KaaruLogo size={21} />
        </Link>
        <div {...stylex.props(styles.searchSlot)}>
          <Search />
        </div>
        <div {...stylex.props(styles.themeSlot)}>
          <ThemeToggle />
        </div>
      </div>

      <nav aria-label="Components" {...stylex.props(styles.nav)}>
        <ul {...stylex.props(styles.list)}>{link("/", "All components", total)}</ul>
        {groups.map((g) => (
          <div key={g} {...stylex.props(styles.group)}>
            <p {...stylex.props(styles.groupLabel)}>{g}</p>
            <ul {...stylex.props(styles.list)}>
              {categories.filter((c) => c.group === g).map((c) => link(`/${c.id}`, c.title, c.count))}
            </ul>
          </div>
        ))}
      </nav>

      <div {...stylex.props(styles.agents)}>
        <p {...stylex.props(styles.groupLabel)}>For agents</p>
        <a href="/llms.txt" {...stylex.props(styles.agentLink)}>
          llms.txt
        </a>
        <a href="/registry.json" {...stylex.props(styles.agentLink)}>
          registry.json
        </a>
      </div>
    </aside>
  )
}

const styles = stylex.create({
  root: {
    position: { default: "sticky", [NARROW]: "sticky" },
    top: 0,
    zIndex: 10,
    height: { default: "100dvh", [NARROW]: "auto" },
    display: "flex",
    flexDirection: "column",
    gap: { default: 28, [NARROW]: 0 },
    paddingBlock: { default: 28, [NARROW]: 0 },
    paddingInline: { default: 20, [NARROW]: 0 },
    overflowY: { default: "auto", [NARROW]: "visible" },
    backgroundColor: "var(--k-canvas)",
    borderBottomWidth: { default: 0, [NARROW]: 1 },
    borderBottomStyle: "solid",
    borderBottomColor: "var(--k-line)",
  },
  top: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr) auto", [NARROW]: "minmax(0, 1fr) auto auto" },
    gridTemplateAreas: { default: '"logo theme" "search search"', [NARROW]: '"logo search theme"' },
    alignItems: "center",
    columnGap: 6,
    rowGap: 16,
    paddingInline: { default: 8, [NARROW]: 16 },
    paddingBlock: { default: 0, [NARROW]: 10 },
  },
  searchSlot: { gridArea: "search", minWidth: 0 },
  themeSlot: { gridArea: "theme", display: "flex" },
  wordmark: {
    gridArea: "logo",
    color: "var(--k-text)",
    textDecoration: "none",
    display: "inline-flex",
  },
  nav: {
    flex: 1,
    display: "flex",
    flexDirection: { default: "column", [NARROW]: "row" },
    gap: { default: 22, [NARROW]: 4 },
    overflowX: { default: "visible", [NARROW]: "auto" },
    paddingInline: { default: 0, [NARROW]: 16 },
    paddingBottom: { default: 0, [NARROW]: 10 },
    scrollbarWidth: "none",
    maskImage: { default: null, [NARROW]: "linear-gradient(to right, #000 85%, transparent)" },
  },
  group: { display: { default: "flex", [NARROW]: "contents" }, flexDirection: "column", gap: 6 },
  groupLabel: {
    display: { default: "block", [NARROW]: "none" },
    margin: 0,
    paddingInline: 8,
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.07em",
    textTransform: "uppercase",
    color: "var(--k-faint)",
  },
  list: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: { default: "column", [NARROW]: "row" },
    gap: { default: 1, [NARROW]: 4 },
  },
  link: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    height: { default: 30, [NARROW]: 32 },
    paddingInline: { default: 8, [NARROW]: 12 },
    borderRadius: { default: 7, [NARROW]: 999 },
    borderWidth: { default: 0, [NARROW]: 1 },
    borderStyle: "solid",
    borderColor: "var(--k-line)",
    color: { default: "var(--k-muted)", ":hover": "var(--k-text)" },
    textDecoration: "none",
    fontSize: 13,
    whiteSpace: "nowrap",
    transitionProperty: "color, background-color",
    transitionDuration: "120ms",
  },
  linkActive: {
    color: { default: "var(--k-text)", [NARROW]: "var(--k-canvas)" },
    backgroundColor: { default: "var(--k-sunken)", [NARROW]: "var(--k-text)" },
    borderColor: { default: "transparent", [NARROW]: "var(--k-text)" },
  },
  count: { fontSize: 11, color: "var(--k-faint)", fontVariantNumeric: "tabular-nums" },
  agents: {
    display: { default: "flex", [NARROW]: "none" },
    flexDirection: "column",
    gap: 4,
    paddingTop: 16,
    backgroundImage: "linear-gradient(to right, var(--k-line-strong) 50%, transparent 50%)",
    backgroundSize: "8px 1px",
    backgroundRepeat: "repeat-x",
    backgroundPosition: "top",
  },
  agentLink: {
    paddingInline: 8,
    fontFamily: "var(--font-mono), ui-monospace, monospace",
    fontSize: 12,
    lineHeight: "24px",
    color: { default: "var(--k-muted)", ":hover": "var(--k-accent)" },
    textDecoration: "none",
  },
})
