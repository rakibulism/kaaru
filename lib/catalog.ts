import { categories, examples, variants, type Category, type Variant } from "./registry.generated"

export { categories, examples, variants }
export type { Category, Variant }

export const groups = [...new Set(categories.map((c) => c.group))]

export const getCategory = (id: string) => categories.find((c) => c.id === id)
export const getVariant = (id: string) => variants.find((v) => v.id === id)
export const variantsOf = (categoryId: string) => variants.filter((v) => v.category === categoryId)

/** Categories whose variants fill the whole preview frame edge to edge. */
export const fullBleed = new Set(["sidebar"])

export const addCommand = (id: string) => `npx kaaru add ${id}`

export function agentBrief(v: Variant, c: Category) {
  return [
    `Kaaru component ${v.id} (${c.title}: ${v.title})`,
    v.description,
    "",
    `Tags: ${v.tags.theme}, ${v.tags.density}${v.tags.style?.length ? ", " + v.tags.style.join(", ") : ""}`,
    ...(v.fonts?.length ? [`Typeface: ${v.fonts.join(", ")} (load it in the app; the component inherits the font)`] : []),
    `Use when: ${v.useWhen.join("; ")}`,
    `Avoid when: ${v.avoidWhen.join("; ")}`,
    "",
    `Add it: ${addCommand(v.id)}`,
    `Dependencies: ${v.dependencies.join(" ")}`,
    "",
    `Props (shared by every ${c.id} variant, in components/kaaru/${c.id}/_contract.ts):`,
    c.props,
  ].join("\n")
}
