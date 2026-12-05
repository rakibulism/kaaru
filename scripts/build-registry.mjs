// Reads registry/ and writes everything agents and the catalog consume:
//   lib/registry.generated.ts   catalog data + example imports
//   public/registry.json        the manifest
//   public/r/<id>.json          files for `npx kaaru add <id>`
//   public/llms.txt             one page an agent can read to use Kaaru
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const reg = join(root, "registry")
const categoryList = JSON.parse(readFileSync(join(reg, "categories.json"), "utf8"))

// Every file served for `npx kaaru add` keeps its attribution in the user's project.
const LICENSE = "Apache-2.0"
const SITE = "https://kaaru-components-lib.vercel.app"
// The library is versioned by the day it was built (YYYY.MM.DD, UTC). Components ship on every
// deploy, so the date says when the catalog last changed. The CLI has its own semver.
const LIBRARY_VERSION = new Date().toISOString().slice(0, 10).replaceAll("-", ".")
const header = (id) => `// ${id} from Kaaru (${SITE}). Apache-2.0, Copyright 2026 Rakibul Islam.\n`

const read = (...p) => readFileSync(join(reg, ...p), "utf8")
const isDir = (p) => existsSync(p) && readdirSync(p, { withFileTypes: true }) && true

// The contract's exported types, without the sample data, for docs and agents.
const propsOf = (contract) =>
  contract
    .split(/\n(?=export |\/\*\*)/)
    .filter((block) => /^(\/\*\*[\s\S]*?\*\/\s*)?export type /.test(block.trim()))
    .join("\n")
    .trim()

const categories = []
const variants = []

for (const cat of categoryList) {
  const dir = join(reg, cat.id)
  if (!existsSync(join(dir, "_contract.ts"))) continue
  const contract = read(cat.id, "_contract.ts")
  const ids = readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(dir, d.name, "meta.json")) && existsSync(join(dir, d.name, "component.tsx")))
    .map((d) => d.name)
    .sort()
  // A category shows up once it has at least one variant.
  if (!ids.length) continue

  for (const slug of ids) {
    const meta = JSON.parse(read(cat.id, slug, "meta.json"))
    const component = read(cat.id, slug, "component.tsx")
    variants.push({
      id: `${cat.id}/${slug}`,
      category: cat.id,
      slug,
      ...meta,
      hasExample: existsSync(join(dir, slug, "example.tsx")),
      component,
    })
  }
  categories.push({ ...cat, props: propsOf(contract), contract, variants: ids.map((s) => `${cat.id}/${s}`) })
}

// ---- public/r/<category>/<variant>.json
rmSync(join(root, "public", "r"), { recursive: true, force: true })
for (const v of variants) {
  const cat = categories.find((c) => c.id === v.category)
  const out = join(root, "public", "r", v.category, `${v.slug}.json`)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(
    out,
    JSON.stringify(
      {
        id: v.id,
        title: v.title,
        license: LICENSE,
        dependencies: v.dependencies ?? [],
        files: [
          { path: `${v.category}/_contract.ts`, content: header(`${v.category} props`) + cat.contract },
          {
            path: `${v.category}/${v.slug}.tsx`,
            content: header(v.id) + v.component.replaceAll('from "../_contract"', 'from "./_contract"'),
          },
        ],
      },
      null,
      2,
    ) + "\n",
  )
}

// ---- public/registry.json
const manifestVariant = ({ component, hasExample, category, slug, ...v }) => ({ ...v, add: `npx kaaru add ${v.id}` })
const manifest = {
  name: "kaaru",
  version: LIBRARY_VERSION,
  variantCount: variants.length,
  categoryCount: categories.length,
  license: LICENSE,
  homepage: SITE,
  description: "Components for AI agents: many styled variants per component, one set of props per category.",
  add: "npx kaaru add <category>/<variant>",
  categories: categories.map((c) => ({
    id: c.id,
    title: c.title,
    group: c.group,
    description: c.description,
    props: c.props,
    variants: variants.filter((v) => v.category === c.id).map(manifestVariant),
  })),
}
writeFileSync(join(root, "public", "registry.json"), JSON.stringify(manifest, null, 2) + "\n")

// ---- public/llms.txt
const llms = [
  "# Kaaru",
  "",
  "> Components for AI agents. Each category (sidebar, table, line chart…) has many variants in different styles that all take the same props, so you pick the look that fits the brief and swap it later without touching the data.",
  "",
  "## How to use",
  "",
  "1. Pick a category below and read its props.",
  "2. Pick the variant whose tags and \"use when\" fit the project (light or dark, density, style). `npx kaaru search <words> --json` finds candidates by name, project or look.",
  "3. Run `npx kaaru add <category>/<variant>`. It copies the component and its contract into `components/kaaru/<category>/`.",
  "4. Install the listed dependencies. Variants are React + StyleX; icons come from Hugeicons.",
  "5. Keep to one look per project: pick variants whose tags agree.",
  "",
  "Machine-readable manifest: /registry.json. Files for one variant: /r/<category>/<variant>.json.",
  "",
  `Library version ${LIBRARY_VERSION}: ${variants.length} variants in ${categories.length} categories. The version is the build date; check it to see if the catalog changed.`,
  "",
  "License: Apache-2.0 (Copyright 2026 Rakibul Islam). Copied files carry a one-line license header; keep it.",
  "",
  "## Rules every variant follows",
  "",
  "- Flat surfaces: no shadows or glows. Floating pieces use a 1px line.",
  "- Every card has a heading and a subtitle.",
  "- Icons from Hugeicons only. People shown with photos, never initials.",
  "- Works at every width from 375 to 1440.",
  "",
  ...categories.flatMap((c) => [
    `## ${c.title} (\`${c.id}\`)`,
    "",
    c.description,
    "",
    "```ts",
    c.props,
    "```",
    "",
    ...variants
      .filter((v) => v.category === c.id)
      .flatMap((v) => [
        `### ${v.id} — ${v.title}`,
        "",
        v.description,
        "",
        `- Tags: ${v.tags.theme}, ${v.tags.density}, ${(v.tags.style ?? []).join(", ")}`,
        ...(v.fonts?.length ? [`- Typeface: ${v.fonts.join(", ")} (load it in your app; the component inherits the font)`] : []),
        `- Use when: ${(v.useWhen ?? []).join("; ")}`,
        `- Avoid when: ${(v.avoidWhen ?? []).join("; ")}`,
        `- Add: \`npx kaaru add ${v.id}\``,
        "",
      ]),
  ]),
].join("\n")
writeFileSync(join(root, "public", "llms.txt"), llms)

// ---- lib/registry.generated.ts
const ident = (id) => "Ex_" + id.replace(/[^a-zA-Z0-9]/g, "_")
const withExample = variants.filter((v) => v.hasExample)
const ts = `// Generated by scripts/build-registry.mjs. Do not edit.
import type { ComponentType } from "react"

${withExample.map((v) => `import ${ident(v.id)} from "@/registry/${v.id}/example"`).join("\n")}

export type VariantTags = { theme: "light" | "dark"; density: string; style?: string[] }

export type Variant = {
  id: string
  category: string
  slug: string
  title: string
  description: string
  useWhen: string[]
  avoidWhen: string[]
  tags: VariantTags
  dependencies: string[]
  preview: { width: number; height: number }
  source: string
  fonts?: string[]
}

export type Category = {
  id: string
  title: string
  group: string
  description: string
  props: string
  variants: string[]
}

export const categories: Category[] = ${JSON.stringify(
  categories.map(({ contract, ...c }) => c),
  null,
  2,
)}

export const variants: Variant[] = ${JSON.stringify(
  variants.map(({ component, hasExample, ...v }) => v),
  null,
  2,
)}

export const examples: Record<string, ComponentType> = {
${withExample.map((v) => `  ${JSON.stringify(v.id)}: ${ident(v.id)},`).join("\n")}
}
`
writeFileSync(join(root, "lib", "registry.generated.ts"), ts)

console.log(`registry ${LIBRARY_VERSION}: ${categories.length} categories, ${variants.length} variants`)
