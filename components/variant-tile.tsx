import Link from "next/link"
import * as stylex from "@stylexjs/stylex"

import { examples, getCategory, type Variant } from "@/lib/catalog"
import { ScaledPreview } from "./scaled-preview"

type Props = { variant: Variant; boxHeight?: number; showCategory?: boolean }

export function VariantTile({ variant, boxHeight = 240, showCategory = true }: Props) {
  const Example = examples[variant.id]
  const category = getCategory(variant.category)
  return (
    <article {...stylex.props(styles.tile)}>
      <div inert {...stylex.props(styles.stage)}>
        {Example ? (
          <ScaledPreview width={variant.preview.width} height={variant.preview.height} boxHeight={boxHeight} padding={20}>
            <Example />
          </ScaledPreview>
        ) : null}
      </div>
      <div {...stylex.props(styles.caption)}>
        <h3 {...stylex.props(styles.title)}>
          <Link href={`/${variant.id}`} {...stylex.props(styles.link)}>
            {showCategory && category ? <span {...stylex.props(styles.category)}>{category.title} · </span> : null}
            {variant.title}
          </Link>
        </h3>
        <p {...stylex.props(styles.meta)}>
          {variant.tags.theme}, {variant.tags.density}
          {variant.tags.style?.length ? `, ${variant.tags.style.slice(0, 2).join(", ")}` : ""}
        </p>
      </div>
    </article>
  )
}

const styles = stylex.create({
  tile: {
    position: "relative",
    flex: 1,
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: "var(--k-line)", ":hover": "var(--k-line-strong)" },
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "var(--k-surface)",
    color: "var(--k-text)",
    textDecoration: "none",
    transitionProperty: "border-color",
    transitionDuration: "140ms",
  },
  stage: {
    backgroundColor: "var(--k-sunken)",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "var(--k-line)",
    pointerEvents: "none",
  },
  caption: { display: "flex", flexDirection: "column", gap: 2, paddingBlock: 12, paddingInline: 14 },
  title: { margin: 0, fontSize: 13, fontWeight: 500 },
  // The link's hit area covers the whole tile, so the tile never nests links.
  link: {
    color: "inherit",
    textDecoration: "none",
    outline: "none",
    "::after": { content: '""', position: "absolute", inset: 0, borderRadius: 14 },
    ":focus-visible::after": { outline: "2px solid var(--k-focus)", outlineOffset: 2 },
  },
  category: { color: "var(--k-muted)", fontWeight: 400 },
  meta: { margin: 0, fontSize: 12, color: "var(--k-faint)" },
})
