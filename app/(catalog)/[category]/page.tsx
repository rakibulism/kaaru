import type { Metadata } from "next"
import { notFound } from "next/navigation"
import * as stylex from "@stylexjs/stylex"

import { CodeBlock } from "@/components/code-block"
import { PageIntro } from "@/components/page-intro"
import { Stitch } from "@/components/stitch"
import { VariantGrid } from "@/components/variant-grid"
import { VariantTile } from "@/components/variant-tile"
import { categories, getCategory, variantsOf } from "@/lib/catalog"

type Params = { params: Promise<{ category: string }> }

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = getCategory((await params).category)
  return c ? { title: c.title, description: c.description } : {}
}

export default async function CategoryPage({ params }: Params) {
  const category = getCategory((await params).category)
  if (!category) notFound()
  const list = variantsOf(category.id)

  return (
    <>
      <PageIntro eyebrow={category.group} title={category.title}>
        <p {...stylex.props(styles.p)}>{category.description}</p>
        <p {...stylex.props(styles.p)}>
          {list.length} {list.length === 1 ? "variant" : "variants"}, all with the same props. Swap one for another without
          touching the data.
        </p>
      </PageIntro>

      {list.length ? (
        <VariantGrid
          minTile={360}
          items={list.map((v) => ({
            id: v.id,
            theme: v.tags.theme,
            density: v.tags.density,
            node: <VariantTile variant={v} boxHeight={300} showCategory={false} />,
          }))}
        />
      ) : (
        <p {...stylex.props(styles.p)}>No variants yet.</p>
      )}

      <Stitch />

      <section aria-labelledby="props" {...stylex.props(styles.section)}>
        <div>
          <h2 id="props" {...stylex.props(styles.h2)}>
            Props
          </h2>
          <p {...stylex.props(styles.sub)}>Every {category.title.toLowerCase()} variant takes exactly these.</p>
        </div>
        <CodeBlock code={category.props} label={`${category.title} props`} />
      </section>
    </>
  )
}

const styles = stylex.create({
  p: { margin: 0 },
  section: { display: "flex", flexDirection: "column", gap: 14, maxWidth: 820 },
  h2: { margin: 0, fontSize: 18, fontWeight: 400, letterSpacing: "-0.01em" },
  sub: { margin: 0, marginTop: 2, fontSize: 13, color: "var(--k-muted)" },
})
