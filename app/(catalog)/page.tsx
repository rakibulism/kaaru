import * as stylex from "@stylexjs/stylex"

import { CopyButton } from "@/components/copy-button"
import { Stitch } from "@/components/stitch"
import { VariantGrid } from "@/components/variant-grid"
import { VariantTile } from "@/components/variant-tile"
import { categories, variants } from "@/lib/catalog"

const NARROW = "@media (max-width: 859px)"

export default function Home() {
  const example = `npx kaaru add ${variants.find((v) => v.category === "sidebar")?.id ?? variants[0]?.id ?? "<category>/<variant>"}`
  return (
    <>
      <section {...stylex.props(styles.hero)}>
        <h1 {...stylex.props(styles.display)}>Kaaru</h1>
        <div {...stylex.props(styles.heroText)}>
          <p {...stylex.props(styles.claim)}>Components for AI agents.</p>
          <p {...stylex.props(styles.lead)}>
            Every part comes in many looks that share one set of props. An agent reads the manifest, picks the look that fits
            the brief, and adds it with one command.
          </p>
        </div>
      </section>

      <dl {...stylex.props(styles.facts)}>
        <div {...stylex.props(styles.fact)}>
          <dt {...stylex.props(styles.factLabel)}>Variants</dt>
          <dd {...stylex.props(styles.factValue)}>{variants.length}</dd>
        </div>
        <div {...stylex.props(styles.fact)}>
          <dt {...stylex.props(styles.factLabel)}>Categories</dt>
          <dd {...stylex.props(styles.factValue)}>{categories.length}</dd>
        </div>
        <div {...stylex.props(styles.fact, styles.factWide)}>
          <dt {...stylex.props(styles.factLabel)}>Add one</dt>
          <dd {...stylex.props(styles.command)}>
            <code {...stylex.props(styles.code)}>{example}</code>
            <CopyButton text={example} label="Copy" />
          </dd>
        </div>
        <div {...stylex.props(styles.fact)}>
          <dt {...stylex.props(styles.factLabel)}>Agents read</dt>
          <dd {...stylex.props(styles.links)}>
            <a href="/llms.txt" {...stylex.props(styles.link)}>
              llms.txt
            </a>
            <a href="/registry.json" {...stylex.props(styles.link)}>
              registry.json
            </a>
          </dd>
        </div>
      </dl>

      <Stitch />

      <VariantGrid
        minTile={300}
        items={variants.map((v) => ({
          id: v.id,
          theme: v.tags.theme,
          density: v.tags.density,
          node: <VariantTile variant={v} />,
        }))}
      />
    </>
  )
}

const styles = stylex.create({
  hero: {
    display: "flex",
    flexDirection: { default: "row", [NARROW]: "column" },
    alignItems: { default: "flex-end", [NARROW]: "flex-start" },
    gap: { default: 48, [NARROW]: 12 },
    marginBottom: 36,
  },
  display: {
    margin: 0,
    fontSize: "clamp(64px, 11vw, 136px)",
    fontWeight: 300,
    letterSpacing: "-0.055em",
    lineHeight: 0.85,
  },
  heroText: { display: "flex", flexDirection: "column", gap: 8, maxWidth: 460, paddingBottom: { default: 8, [NARROW]: 0 } },
  claim: { margin: 0, fontSize: 20, letterSpacing: "-0.01em" },
  lead: { margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--k-muted)", textWrap: "pretty" },
  facts: {
    margin: 0,
    display: "grid",
    gridTemplateColumns: { default: "120px 120px minmax(0, 1fr) auto", [NARROW]: "1fr 1fr" },
    gap: { default: 32, [NARROW]: 20 },
  },
  fact: { display: "flex", flexDirection: "column", gap: 6, minWidth: 0 },
  factWide: { gridColumn: { default: "auto", [NARROW]: "1 / -1" } },
  factLabel: { fontSize: 12, color: "var(--k-faint)" },
  factValue: { margin: 0, fontSize: 30, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1, fontVariantNumeric: "tabular-nums" },
  command: { margin: 0, display: "flex", alignItems: "center", gap: 10, minWidth: 0 },
  code: {
    fontFamily: "var(--font-mono), ui-monospace, monospace",
    fontSize: 13,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  links: { margin: 0, display: "flex", gap: 14 },
  link: {
    fontFamily: "var(--font-mono), ui-monospace, monospace",
    fontSize: 13,
    lineHeight: "30px",
    color: { default: "var(--k-text)", ":hover": "var(--k-accent)" },
    textDecorationColor: "var(--k-line-strong)",
    textUnderlineOffset: 4,
  },
})
