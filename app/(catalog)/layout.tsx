import * as stylex from "@stylexjs/stylex"

import { CatalogNav } from "@/components/catalog-nav"
import { categories, variants } from "@/lib/catalog"

const NARROW = "@media (max-width: 859px)"

export default function CatalogLayout({ children }: { children: React.ReactNode }) {
  const nav = categories.map((c) => ({ id: c.id, title: c.title, group: c.group, count: c.variants.length }))
  return (
    <div {...stylex.props(styles.shell)}>
      <CatalogNav categories={nav} total={variants.length} />
      <main {...stylex.props(styles.main)}>{children}</main>
    </div>
  )
}

const styles = stylex.create({
  shell: {
    display: "grid",
    gridTemplateColumns: { default: "232px minmax(0, 1fr)", [NARROW]: "minmax(0, 1fr)" },
    minHeight: "100dvh",
  },
  main: {
    minWidth: 0,
    paddingBlock: { default: 40, [NARROW]: 24 },
    paddingInline: { default: 40, [NARROW]: 16 },
    paddingBottom: 64,
  },
})
