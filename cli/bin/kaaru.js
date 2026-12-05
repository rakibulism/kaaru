#!/usr/bin/env node
// Kaaru CLI. Copies components from the registry into your project.
//
//   npx kaaru list [category]
//   npx kaaru search <words…> [--limit 20] [--json]
//   npx kaaru info <category>/<variant>
//   npx kaaru add <category>/<variant> [more…] [--dir components/kaaru] [--force]
//
// The registry defaults to the hosted catalog. Point it elsewhere with
// --registry <url-or-folder> or KAARU_REGISTRY (a local folder works too).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, isAbsolute, join, relative, resolve } from "node:path"

const DEFAULT_REGISTRY = "https://kaaru-components-lib.vercel.app"

const argv = process.argv.slice(2)
const flags = {}
const args = []
for (let i = 0; i < argv.length; i++) {
  const a = argv[i]
  if (a === "--force") flags.force = true
  else if (a === "--json") flags.json = true
  else if (a === "--dir" || a === "--registry" || a === "--limit") flags[a.slice(2)] = argv[++i]
  else if (a === "-h" || a === "--help") flags.help = true
  else args.push(a)
}
const [command, ...rest] = args
const registry = flags.registry || process.env.KAARU_REGISTRY || DEFAULT_REGISTRY
const outDir = resolve(process.cwd(), flags.dir || "components/kaaru")

async function load(path) {
  if (/^https?:\/\//.test(registry)) {
    const res = await fetch(`${registry.replace(/\/$/, "")}/${path}`)
    if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${path}`)
    return res.json()
  }
  const base = isAbsolute(registry) ? registry : resolve(process.cwd(), registry)
  const file = join(base, path)
  if (!existsSync(file)) throw new Error(`Not found: ${file}`)
  return JSON.parse(readFileSync(file, "utf8"))
}

function packageManager() {
  const cwd = process.cwd()
  if (existsSync(join(cwd, "pnpm-lock.yaml"))) return "pnpm add"
  if (existsSync(join(cwd, "yarn.lock"))) return "yarn add"
  if (existsSync(join(cwd, "bun.lock")) || existsSync(join(cwd, "bun.lockb"))) return "bun add"
  return "npm install"
}

async function list(category) {
  const manifest = await load("registry.json")
  for (const c of manifest.categories) {
    if (category && c.id !== category) continue
    console.log(`\n${c.title} (${c.id})  ${c.description}`)
    for (const v of c.variants) console.log(`  ${v.id.padEnd(26)} ${v.tags.theme}, ${v.tags.density}  ${v.description}`)
  }
}

// Same ranking as the catalog's search: every word must match somewhere, titles and word starts
// count most, and when nothing matches every word the closest results come back, marked loose.
function rank(manifest, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const entries = manifest.categories.flatMap((c) => [
    {
      kind: "category",
      id: c.id,
      title: c.title,
      category: c.title,
      description: c.description,
      count: c.variants.length,
      fields: [
        [c.title.toLowerCase(), 6],
        [c.id, 5],
        [c.group.toLowerCase(), 2],
        [c.description.toLowerCase(), 1],
      ],
    },
    ...c.variants.map((v) => ({
      kind: "variant",
      id: v.id,
      title: v.title,
      category: c.title,
      description: v.description,
      theme: v.tags.theme,
      density: v.tags.density,
      fields: [
        [v.title.toLowerCase(), 6],
        [c.title.toLowerCase(), 5],
        [v.id, 4],
        [[v.tags.theme, v.tags.density, ...(v.tags.style || []), ...(v.fonts || [])].join(" ").toLowerCase(), 3],
        [v.description.toLowerCase(), 1],
        [(v.useWhen || []).join(" ").toLowerCase(), 1],
      ],
    })),
  ])
  const scored = []
  for (const e of entries) {
    let score = 0
    let hits = 0
    for (const w of words) {
      let best = 0
      for (const [text, weight] of e.fields) {
        const at = text.indexOf(w)
        if (at < 0) continue
        const startsWord = at === 0 || /[\s/·,-]/.test(text[at - 1])
        best = Math.max(best, weight * (startsWord ? 2 : 1))
      }
      if (best) hits++
      score += best
    }
    if (hits) scored.push({ e, score: score + (e.kind === "category" ? 3 : 0), hits })
  }
  const exact = scored.filter((x) => x.hits === words.length)
  const pool = exact.length ? exact : scored
  pool.sort((a, b) => b.hits - a.hits || b.score - a.score || a.e.title.localeCompare(b.e.title))
  return { results: pool.map((x) => x.e), loose: !exact.length && pool.length > 0 }
}

async function search(words) {
  const query = words.join(" ").trim()
  if (!query) throw new Error('Give some words to search for, e.g. npx kaaru search dark gauge')
  const limit = Math.max(1, Number(flags.limit) || 20)
  const manifest = await load("registry.json")
  const { results, loose } = rank(manifest, query)
  const shown = results.slice(0, limit)
  if (flags.json) {
    const out = shown.map(({ fields, ...e }) => (e.kind === "variant" ? { ...e, add: `npx kaaru add ${e.id}` } : e))
    console.log(JSON.stringify({ query, loose, total: results.length, results: out }, null, 2))
    return
  }
  if (!results.length) {
    console.log(`No components match "${query}". Try a category like "gauge", a look like "dark", or a project name.`)
    return
  }
  const head = loose ? `No exact match for "${query}". Closest results:` : `${results.length} ${results.length === 1 ? "result" : "results"} for "${query}"`
  console.log(`${head}${results.length > shown.length ? ` (showing ${shown.length}; use --limit)` : ""}\n`)
  for (const e of shown) {
    if (e.kind === "category") {
      console.log(`  ${e.id.padEnd(30)} ${e.title}, ${e.count} ${e.count === 1 ? "variant" : "variants"}. Run: npx kaaru list ${e.id}`)
    } else {
      console.log(`  ${e.id.padEnd(30)} ${`${e.theme}, ${e.density}`.padEnd(20)} ${e.description}`)
    }
  }
  if (shown.some((e) => e.kind === "variant")) console.log(`\nAdd one: npx kaaru add <id>   Details: npx kaaru info <id>`)
}

async function info(id) {
  const manifest = await load("registry.json")
  const [cat] = id.split("/")
  const c = manifest.categories.find((x) => x.id === cat)
  const v = c?.variants.find((x) => x.id === id)
  if (!v) throw new Error(`No variant "${id}". Run "npx kaaru list" to see them.`)
  console.log(`${v.id}: ${v.title}\n${v.description}\n`)
  console.log(`Tags:       ${v.tags.theme}, ${v.tags.density}, ${(v.tags.style || []).join(", ")}`)
  console.log(`Use when:   ${v.useWhen.join("; ")}`)
  console.log(`Avoid when: ${v.avoidWhen.join("; ")}`)
  console.log(`\nProps:\n${c.props}`)
}

async function add(ids) {
  if (!ids.length) throw new Error("Name at least one variant, e.g. npx kaaru add sidebar/hookflash")
  const deps = new Set()
  for (const id of ids) {
    if (!/^[a-z0-9-]+\/[a-z0-9-]+$/.test(id)) throw new Error(`"${id}" should look like category/variant`)
    const item = await load(`r/${id}.json`)
    for (const f of item.files) {
      const target = join(outDir, f.path)
      const shown = relative(process.cwd(), target)
      const isContract = f.path.endsWith("/_contract.ts")
      if (existsSync(target) && !flags.force) {
        if (isContract && readFileSync(target, "utf8") === f.content) continue
        console.log(`skip   ${shown} (exists; use --force to overwrite)`)
        continue
      }
      mkdirSync(dirname(target), { recursive: true })
      writeFileSync(target, f.content)
      console.log(`write  ${shown}`)
    }
    for (const d of item.dependencies || []) deps.add(d)
  }
  if (deps.size) console.log(`\nInstall dependencies:\n  ${packageManager()} ${[...deps].join(" ")}`)
  console.log("\nStyleX needs its compiler set up in the app (Babel + PostCSS plugin).")
}

const help = `Kaaru: components for AI agents.

  npx kaaru list [category]          Show categories and variants
  npx kaaru search <words…>          Find variants by name, project, look or use
  npx kaaru info <category>/<variant> Show a variant's tags, use cases and props
  npx kaaru add <id> [<id>…]         Copy variants into components/kaaru/

Options: --dir <folder>  --registry <url|folder>  --force
Search:  --limit <n>  --json`

try {
  if (flags.help || !command) console.log(help)
  else if (command === "list") await list(rest[0])
  else if (command === "search") await search(rest)
  else if (command === "info") await info(rest[0] || "")
  else if (command === "add") await add(rest)
  else {
    console.log(help)
    process.exitCode = 1
  }
} catch (err) {
  console.error(`kaaru: ${err.message}`)
  process.exitCode = 1
}
