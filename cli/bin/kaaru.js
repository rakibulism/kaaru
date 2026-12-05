#!/usr/bin/env node
// Kaaru CLI. Copies components from the registry into your project.
//
//   npx kaaru list [category]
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
  else if (a === "--dir" || a === "--registry") flags[a.slice(2)] = argv[++i]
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
  npx kaaru info <category>/<variant> Show a variant's tags, use cases and props
  npx kaaru add <id> [<id>…]         Copy variants into components/kaaru/

Options: --dir <folder>  --registry <url|folder>  --force`

try {
  if (flags.help || !command) console.log(help)
  else if (command === "list") await list(rest[0])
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
