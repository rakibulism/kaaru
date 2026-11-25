import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import * as stylex from "@stylexjs/stylex"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons"

import { CodeBlock } from "@/components/code-block"
import { CopyButton } from "@/components/copy-button"
import { Stitch } from "@/components/stitch"
import { VariantTile } from "@/components/variant-tile"
import { WidthPreview } from "@/components/width-preview"
import { addCommand, agentBrief, examples, fullBleed, getCategory, getVariant, variants, variantsOf } from "@/lib/catalog"

type Params = { params: Promise<{ category: string; variant: string }> }

const NARROW = "@media (max-width: 1099px)"

export function generateStaticParams() {
  return variants.map((v) => ({ category: v.category, variant: v.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category, variant } = await params
  const v = getVariant(`${category}/${variant}`)
  const c = getCategory(category)
  return v && c ? { title: `${c.title}: ${v.title}`, description: v.description } : {}
}

export default async function VariantPage({ params }: Params) {
  const { category: categoryId, variant: slug } = await params
  const category = getCategory(categoryId)
  const variant = getVariant(`${categoryId}/${slug}`)
  if (!category || !variant) notFound()
  const others = variantsOf(category.id).filter((v) => v.id !== variant.id)
  const command = addCommand(variant.id)
  const Example = examples[variant.id]

  return (
    <>
      <Link href={`/${category.id}`} {...stylex.props(styles.back)}>
        <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={1.7} />
        {category.title}
      </Link>

      <header {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.headText)}>
          <h1 {...stylex.props(styles.title)}>{variant.title}</h1>
          <p {...stylex.props(styles.description)}>{variant.description}</p>
        </div>
        <div {...stylex.props(styles.actions)}>
          <CopyButton text={agentBrief(variant, category)} label="Copy for agent" variant="solid" />
        </div>
      </header>

      <div {...stylex.props(styles.layout)}>
        <WidthPreview
          src={`/preview/${variant.id}`}
          natural={variant.preview}
          fullBleed={fullBleed.has(category.id)}
        >
          {Example ? <Example /> : null}
        </WidthPreview>

        <aside {...stylex.props(styles.side)}>
          <section {...stylex.props(styles.block)}>
            <h2 {...stylex.props(styles.h2)}>Add it</h2>
            <p {...stylex.props(styles.sub)}>Copies the component and its props into components/kaaru.</p>
            <div {...stylex.props(styles.command)}>
              <code {...stylex.props(styles.code)}>{command}</code>
              <CopyButton text={command} label="Copy" />
            </div>
          </section>

          <section {...stylex.props(styles.block)}>
            <h2 {...stylex.props(styles.h2)}>Use it when</h2>
            <ul {...stylex.props(styles.bullets)}>
              {variant.useWhen.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </section>

          <section {...stylex.props(styles.block)}>
            <h2 {...stylex.props(styles.h2)}>Skip it when</h2>
            <ul {...stylex.props(styles.bullets)}>
              {variant.avoidWhen.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </section>

          <section {...stylex.props(styles.block)}>
            <h2 {...stylex.props(styles.h2)}>Details</h2>
            <dl {...stylex.props(styles.details)}>
              <dt {...stylex.props(styles.dt)}>Theme</dt>
              <dd {...stylex.props(styles.dd)}>{variant.tags.theme}</dd>
              <dt {...stylex.props(styles.dt)}>Density</dt>
              <dd {...stylex.props(styles.dd)}>{variant.tags.density}</dd>
              <dt {...stylex.props(styles.dt)}>Style</dt>
              <dd {...stylex.props(styles.dd)}>{variant.tags.style?.join(", ") || "—"}</dd>
              {variant.fonts?.length ? (
                <>
                  <dt {...stylex.props(styles.dt)}>Typeface</dt>
                  <dd {...stylex.props(styles.dd)}>{variant.fonts.join(", ")}</dd>
                </>
              ) : null}
              <dt {...stylex.props(styles.dt)}>Needs</dt>
              <dd {...stylex.props(styles.dd, styles.mono)}>{variant.dependencies.join(" ")}</dd>
            </dl>
          </section>
        </aside>
      </div>

      <Stitch />

      <section aria-labelledby="props" {...stylex.props(styles.section)}>
        <div>
          <h2 id="props" {...stylex.props(styles.h2Large)}>
            Props
          </h2>
          <p {...stylex.props(styles.sub)}>Shared by every {category.title.toLowerCase()} variant.</p>
        </div>
        <CodeBlock code={category.props} label={`${category.title} props`} />
      </section>

      {others.length ? (
        <>
          <Stitch />
          <section aria-labelledby="others" {...stylex.props(styles.section)}>
            <div>
              <h2 id="others" {...stylex.props(styles.h2Large)}>
                Same props, other looks
              </h2>
              <p {...stylex.props(styles.sub)}>Drop any of these in place of {variant.title}.</p>
            </div>
            <ul {...stylex.props(styles.grid)}>
              {others.map((v) => (
                <li key={v.id} {...stylex.props(styles.cell)}>
                  <VariantTile variant={v} showCategory={false} />
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : null}
    </>
  )
}

const styles = stylex.create({
  back: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    marginBottom: 16,
    fontSize: 13,
    color: { default: "var(--k-muted)", ":hover": "var(--k-text)" },
    textDecoration: "none",
  },
  head: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 16,
    marginBottom: 28,
  },
  headText: { display: "flex", flexDirection: "column", gap: 10, maxWidth: 640 },
  title: { margin: 0, fontSize: "clamp(34px, 5vw, 52px)", fontWeight: 300, letterSpacing: "-0.035em", lineHeight: 1.02 },
  description: { margin: 0, fontSize: 15, lineHeight: 1.55, color: "var(--k-muted)", textWrap: "pretty" },
  actions: { display: "flex", gap: 8 },
  layout: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr) 300px", [NARROW]: "minmax(0, 1fr)" },
    gap: 32,
    alignItems: "start",
  },
  side: { display: "flex", flexDirection: "column", gap: 24, paddingTop: { default: 40, [NARROW]: 0 } },
  block: { display: "flex", flexDirection: "column", gap: 8 },
  h2: { margin: 0, fontSize: 14, fontWeight: 500 },
  h2Large: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.01em" },
  sub: { margin: 0, marginTop: 2, fontSize: 13, color: "var(--k-muted)" },
  command: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 4,
    padding: 8,
    paddingLeft: 12,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--k-line)",
    borderRadius: 10,
    backgroundColor: "var(--k-surface)",
    minWidth: 0,
  },
  code: {
    fontFamily: "var(--font-mono), ui-monospace, monospace",
    fontSize: 12,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  bullets: { margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 4, fontSize: 13, lineHeight: 1.5, color: "var(--k-muted)" },
  details: { margin: 0, display: "grid", gridTemplateColumns: "72px minmax(0, 1fr)", rowGap: 6, columnGap: 12, fontSize: 13 },
  dt: { color: "var(--k-faint)" },
  dd: { margin: 0, color: "var(--k-text)", overflowWrap: "anywhere" },
  mono: { fontFamily: "var(--font-mono), ui-monospace, monospace", fontSize: 12, lineHeight: 1.6 },
  section: { display: "flex", flexDirection: "column", gap: 14 },
  grid: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gap: 12,
    gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
  },
  cell: { display: "flex", minWidth: 0 },
})
